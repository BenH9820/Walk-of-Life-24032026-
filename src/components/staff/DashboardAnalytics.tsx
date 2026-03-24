import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, TrendingUp, Users, Clock, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface AnalyticsProps {
  detailed?: boolean;
}

const DashboardAnalytics = ({ detailed = false }: AnalyticsProps) => {
  const [stats, setStats] = useState({
    totalCases: 0,
    newCases: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [sentimentData, setSentimentData] = useState<any[]>([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      // Get overall stats
      const { data: allCases, error: casesError } = await supabase
        .from('conversations')
        .select('status, category, sentiment');

      if (casesError) throw casesError;

      const newCases = allCases?.filter(c => c.status === 'new').length || 0;
      const inProgress = allCases?.filter(c => c.status === 'in_progress').length || 0;
      const resolved = allCases?.filter(c => c.status === 'resolved' || c.status === 'closed').length || 0;

      setStats({
        totalCases: allCases?.length || 0,
        newCases,
        inProgress,
        resolved,
      });

      // Category distribution
      const categoryCount: Record<string, number> = {};
      allCases?.forEach(c => {
        if (c.category) {
          categoryCount[c.category] = (categoryCount[c.category] || 0) + 1;
        }
      });

      const categoryLabels: Record<string, string> = {
        palliative_care: 'Palliative Care',
        moments_of_light: 'Moments of Light',
        memory_journey: 'Memory Journey',
        volunteers: 'Volunteers',
        donations: 'Donations',
        patient_info: 'Patient Info',
        family_info: 'Family Info',
        general: 'General'
      };

      setCategoryData(
        Object.entries(categoryCount).map(([key, value]) => ({
          name: categoryLabels[key] || key,
          count: value
        }))
      );

      // Sentiment distribution
      const sentimentCount: Record<string, number> = {};
      allCases?.forEach(c => {
        if (c.sentiment) {
          sentimentCount[c.sentiment] = (sentimentCount[c.sentiment] || 0) + 1;
        }
      });

      setSentimentData(
        Object.entries(sentimentCount).map(([key, value]) => ({
          name: key.charAt(0).toUpperCase() + key.slice(1),
          value
        }))
      );

    } catch (error) {
      console.error('Error loading analytics:', error);
    }
  };

  const COLORS = ['#008080', '#d4af37', '#FF8042', '#00C49F', '#FFBB28'];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCases}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Cases</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.newCases}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.inProgress}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.resolved}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      {detailed && (
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Cases by Category</CardTitle>
              <CardDescription>Distribution of cases across service categories</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#008080" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sentiment Analysis</CardTitle>
              <CardDescription>Emotional tone of conversations</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DashboardAnalytics;