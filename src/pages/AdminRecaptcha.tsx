import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Shield, TrendingDown, TrendingUp, AlertTriangle, Download, FileText, FileJson } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

interface RecaptchaLog {
  id: string;
  created_at: string;
  form_type: string;
  recaptcha_score: number;
  success: boolean;
  action: string | null;
  user_identifier: string | null;
  ip_address: string | null;
  error_message: string | null;
}

interface FormStats {
  form_type: string;
  total: number;
  successful: number;
  failed: number;
  avg_score: number;
  suspicious_count: number;
}

export default function AdminRecaptcha() {
  const [logs, setLogs] = useState<RecaptchaLog[]>([]);
  const [stats, setStats] = useState<FormStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h');

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  const fetchData = async () => {
    setLoading(true);
    
    // Calculate date range
    const now = new Date();
    const startDate = new Date();
    switch (timeRange) {
      case '24h':
        startDate.setHours(now.getHours() - 24);
        break;
      case '7d':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(now.getDate() - 30);
        break;
    }

    // Fetch logs
    const { data: logsData, error: logsError } = await supabase
      .from('recaptcha_logs')
      .select('*')
      .gte('created_at', startDate.toISOString())
      .order('created_at', { ascending: false })
      .limit(100);

    if (logsError) {
      console.error('Error fetching logs:', logsError);
    } else {
      setLogs(logsData || []);
      
      // Calculate statistics
      const formGroups = (logsData || []).reduce((acc, log) => {
        if (!acc[log.form_type]) {
          acc[log.form_type] = [];
        }
        acc[log.form_type].push(log);
        return acc;
      }, {} as Record<string, RecaptchaLog[]>);

      const statsData = Object.entries(formGroups).map(([form_type, formLogs]) => {
        const successful = formLogs.filter(l => l.success).length;
        const failed = formLogs.filter(l => !l.success).length;
        const avgScore = formLogs.reduce((sum, l) => sum + (l.recaptcha_score || 0), 0) / formLogs.length;
        const suspicious = formLogs.filter(l => l.recaptcha_score < 0.3).length;

        return {
          form_type,
          total: formLogs.length,
          successful,
          failed,
          avg_score: avgScore,
          suspicious_count: suspicious
        };
      });

      setStats(statsData);
    }

    setLoading(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 0.7) return 'text-green-600';
    if (score >= 0.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 0.7) return <Badge className="bg-green-600">High Trust</Badge>;
    if (score >= 0.5) return <Badge className="bg-yellow-600">Medium</Badge>;
    return <Badge variant="destructive">Suspicious</Badge>;
  };

  const totalAttempts = stats.reduce((sum, s) => sum + s.total, 0);
  const totalSuccessful = stats.reduce((sum, s) => sum + s.successful, 0);
  const totalFailed = stats.reduce((sum, s) => sum + s.failed, 0);
  const totalSuspicious = stats.reduce((sum, s) => sum + s.suspicious_count, 0);
  const overallAvgScore = stats.length > 0 
    ? stats.reduce((sum, s) => sum + s.avg_score * s.total, 0) / totalAttempts 
    : 0;

  const exportToCSV = () => {
    setExporting(true);
    try {
      // Create CSV header
      const headers = [
        'Timestamp',
        'Form Type',
        'Score',
        'Success',
        'Action',
        'User Identifier',
        'IP Address',
        'Error Message'
      ];

      // Create CSV rows
      const rows = logs.map(log => [
        format(new Date(log.created_at), 'yyyy-MM-dd HH:mm:ss'),
        log.form_type.replace(/_/g, ' '),
        (log.recaptcha_score || 0).toFixed(2),
        log.success ? 'Yes' : 'No',
        log.action || '',
        log.user_identifier || '',
        log.ip_address || '',
        log.error_message || ''
      ]);

      // Combine headers and rows
      const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
      ].join('\n');

      // Create download link
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `recaptcha-report-${format(new Date(), 'yyyy-MM-dd-HHmmss')}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success('CSV report exported successfully');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export CSV report');
    } finally {
      setExporting(false);
    }
  };

  const exportToJSON = () => {
    setExporting(true);
    try {
      const report = {
        generated_at: new Date().toISOString(),
        time_range: timeRange,
        summary: {
          total_attempts: totalAttempts,
          successful: totalSuccessful,
          failed: totalFailed,
          suspicious: totalSuspicious,
          overall_avg_score: parseFloat(overallAvgScore.toFixed(2)),
          success_rate: totalAttempts > 0 ? parseFloat(((totalSuccessful / totalAttempts) * 100).toFixed(2)) : 0
        },
        form_statistics: stats.map(stat => ({
          form_type: stat.form_type,
          total: stat.total,
          successful: stat.successful,
          failed: stat.failed,
          suspicious: stat.suspicious_count,
          avg_score: parseFloat(stat.avg_score.toFixed(2)),
          success_rate: parseFloat(((stat.successful / stat.total) * 100).toFixed(2))
        })),
        detailed_logs: logs.map(log => ({
          timestamp: log.created_at,
          form_type: log.form_type,
          score: log.recaptcha_score,
          success: log.success,
          action: log.action,
          user_identifier: log.user_identifier,
          ip_address: log.ip_address,
          error_message: log.error_message
        })),
        risk_analysis: {
          high_risk_attempts: logs.filter(l => l.recaptcha_score < 0.3).length,
          medium_risk_attempts: logs.filter(l => l.recaptcha_score >= 0.3 && l.recaptcha_score < 0.5).length,
          low_risk_attempts: logs.filter(l => l.recaptcha_score >= 0.5).length,
          unique_ips: new Set(logs.map(l => l.ip_address).filter(Boolean)).size,
          unique_users: new Set(logs.map(l => l.user_identifier).filter(Boolean)).size
        }
      };

      const jsonContent = JSON.stringify(report, null, 2);
      const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `recaptcha-report-${format(new Date(), 'yyyy-MM-dd-HHmmss')}.json`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success('JSON report exported successfully');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export JSON report');
    } finally {
      setExporting(false);
    }
  };

  const exportDetailedReport = () => {
    setExporting(true);
    try {
      const reportLines = [
        '='.repeat(80),
        'reCAPTCHA SECURITY AUDIT REPORT',
        '='.repeat(80),
        '',
        `Generated: ${format(new Date(), 'MMMM dd, yyyy HH:mm:ss')}`,
        `Time Range: ${timeRange}`,
        '',
        '='.repeat(80),
        'EXECUTIVE SUMMARY',
        '='.repeat(80),
        '',
        `Total Verification Attempts: ${totalAttempts}`,
        `Successful Verifications: ${totalSuccessful} (${totalAttempts > 0 ? ((totalSuccessful / totalAttempts) * 100).toFixed(1) : 0}%)`,
        `Failed Verifications: ${totalFailed} (${totalAttempts > 0 ? ((totalFailed / totalAttempts) * 100).toFixed(1) : 0}%)`,
        `Suspicious Activity: ${totalSuspicious} (${totalAttempts > 0 ? ((totalSuspicious / totalAttempts) * 100).toFixed(1) : 0}%)`,
        `Overall Average Score: ${overallAvgScore.toFixed(2)}`,
        '',
        '='.repeat(80),
        'FORM-SPECIFIC ANALYSIS',
        '='.repeat(80),
        ''
      ];

      stats.forEach(stat => {
        reportLines.push(
          `-`.repeat(80),
          `Form Type: ${stat.form_type.toUpperCase().replace(/_/g, ' ')}`,
          `-`.repeat(80),
          `  Total Attempts: ${stat.total}`,
          `  Successful: ${stat.successful} (${((stat.successful / stat.total) * 100).toFixed(1)}%)`,
          `  Failed: ${stat.failed}`,
          `  Suspicious: ${stat.suspicious_count}`,
          `  Average Score: ${stat.avg_score.toFixed(2)}`,
          ''
        );
      });

      reportLines.push(
        '='.repeat(80),
        'RISK ASSESSMENT',
        '='.repeat(80),
        '',
        `High Risk (Score < 0.3): ${logs.filter(l => l.recaptcha_score < 0.3).length} attempts`,
        `Medium Risk (Score 0.3-0.5): ${logs.filter(l => l.recaptcha_score >= 0.3 && l.recaptcha_score < 0.5).length} attempts`,
        `Low Risk (Score >= 0.5): ${logs.filter(l => l.recaptcha_score >= 0.5).length} attempts`,
        '',
        `Unique IP Addresses: ${new Set(logs.map(l => l.ip_address).filter(Boolean)).size}`,
        `Unique User Identifiers: ${new Set(logs.map(l => l.user_identifier).filter(Boolean)).size}`,
        '',
        '='.repeat(80),
        'RECOMMENDATIONS',
        '='.repeat(80),
        ''
      );

      if (overallAvgScore < 0.6) {
        reportLines.push('⚠️  CRITICAL: Overall score below recommended threshold');
        reportLines.push('   Action: Review form security settings and consider additional measures');
        reportLines.push('');
      }

      if (totalSuspicious > totalAttempts * 0.1) {
        reportLines.push('⚠️  WARNING: High suspicious activity rate detected');
        reportLines.push('   Action: Investigate IP addresses and user patterns');
        reportLines.push('');
      }

      if (totalFailed > totalSuccessful) {
        reportLines.push('⚠️  ALERT: More failed than successful verifications');
        reportLines.push('   Action: Check for bot attacks or misconfigured reCAPTCHA');
        reportLines.push('');
      }

      reportLines.push(
        '='.repeat(80),
        'END OF REPORT',
        '='.repeat(80)
      );

      const reportContent = reportLines.join('\n');
      const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `recaptcha-audit-${format(new Date(), 'yyyy-MM-dd-HHmmss')}.txt`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success('Detailed audit report exported successfully');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export detailed report');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">reCAPTCHA Security Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Monitor form submissions and detect suspicious patterns
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="flex gap-2">
            <Button
              onClick={exportToCSV}
              disabled={exporting || logs.length === 0}
              variant="outline"
              size="sm"
            >
              <FileText className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
            <Button
              onClick={exportToJSON}
              disabled={exporting || logs.length === 0}
              variant="outline"
              size="sm"
            >
              <FileJson className="h-4 w-4 mr-2" />
              Export JSON
            </Button>
            <Button
              onClick={exportDetailedReport}
              disabled={exporting || logs.length === 0}
              variant="outline"
              size="sm"
            >
              <Download className="h-4 w-4 mr-2" />
              Audit Report
            </Button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setTimeRange('24h')}
              className={`px-4 py-2 rounded ${
                timeRange === '24h' ? 'bg-primary text-primary-foreground' : 'bg-secondary'
              }`}
            >
              24 Hours
            </button>
            <button
              onClick={() => setTimeRange('7d')}
              className={`px-4 py-2 rounded ${
                timeRange === '7d' ? 'bg-primary text-primary-foreground' : 'bg-secondary'
              }`}
            >
              7 Days
            </button>
            <button
              onClick={() => setTimeRange('30d')}
              className={`px-4 py-2 rounded ${
                timeRange === '30d' ? 'bg-primary text-primary-foreground' : 'bg-secondary'
              }`}
            >
              30 Days
            </button>
          </div>
        </div>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Attempts</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAttempts}</div>
            <p className="text-xs text-muted-foreground">
              All form submissions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Successful</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{totalSuccessful}</div>
            <p className="text-xs text-muted-foreground">
              {totalAttempts > 0 ? ((totalSuccessful / totalAttempts) * 100).toFixed(1) : 0}% success rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocked</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalFailed}</div>
            <p className="text-xs text-muted-foreground">
              {totalAttempts > 0 ? ((totalFailed / totalAttempts) * 100).toFixed(1) : 0}% blocked
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suspicious</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{totalSuspicious}</div>
            <p className="text-xs text-muted-foreground">
              Score below 0.3 threshold
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Average Score Alert */}
      {overallAvgScore < 0.6 && totalAttempts > 10 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Warning: Overall average reCAPTCHA score is {overallAvgScore.toFixed(2)}. 
            This indicates potential bot activity. Consider reviewing your forms and security settings.
          </AlertDescription>
        </Alert>
      )}

      {/* Export Information */}
      {logs.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Export Information</CardTitle>
            <CardDescription>Current dataset available for export</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Available Records</p>
                <p className="text-2xl font-bold">{logs.length}</p>
                <p className="text-xs text-muted-foreground">
                  Last {timeRange} period
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Unique IPs</p>
                <p className="text-2xl font-bold">
                  {new Set(logs.map(l => l.ip_address).filter(Boolean)).size}
                </p>
                <p className="text-xs text-muted-foreground">
                  Different sources detected
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Forms Covered</p>
                <p className="text-2xl font-bold">{stats.length}</p>
                <p className="text-xs text-muted-foreground">
                  Different form types
                </p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium mb-2">Export Formats:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• <strong>CSV</strong> - Spreadsheet format for data analysis</li>
                <li>• <strong>JSON</strong> - Structured data with statistics and risk analysis</li>
                <li>• <strong>Audit Report</strong> - Human-readable security assessment</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Form-specific Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Form Statistics</CardTitle>
          <CardDescription>Breakdown by form type</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : stats.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No data available for the selected time range
            </div>
          ) : (
            <div className="space-y-4">
              {stats.map((stat) => (
                <div key={stat.form_type} className="border-b pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold capitalize">
                      {stat.form_type.replace(/_/g, ' ')}
                    </h3>
                    <Badge variant="outline">{stat.total} attempts</Badge>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Success Rate</p>
                      <p className="font-medium text-green-600">
                        {((stat.successful / stat.total) * 100).toFixed(1)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Blocked</p>
                      <p className="font-medium text-red-600">
                        {stat.failed}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Avg Score</p>
                      <p className={`font-medium ${getScoreColor(stat.avg_score)}`}>
                        {stat.avg_score.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Suspicious</p>
                      <p className="font-medium text-yellow-600">
                        {stat.suspicious_count}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Logs */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Verification Logs</CardTitle>
          <CardDescription>Last 100 attempts in selected time range</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : logs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No logs available for the selected time range
            </div>
          ) : (
            <div className="space-y-2">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between p-3 border rounded hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium capitalize">
                        {log.form_type.replace(/_/g, ' ')}
                      </span>
                      {getScoreBadge(log.recaptcha_score || 0)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {format(new Date(log.created_at), 'MMM dd, yyyy HH:mm:ss')}
                      {log.ip_address && ` • IP: ${log.ip_address}`}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold ${getScoreColor(log.recaptcha_score || 0)}`}>
                      {(log.recaptcha_score || 0).toFixed(2)}
                    </div>
                    {log.error_message && (
                      <div className="text-xs text-red-600 mt-1">
                        {log.error_message}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
