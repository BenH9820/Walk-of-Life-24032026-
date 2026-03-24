import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, MessageCircle, Copy, Send, Share2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface FeedbackShareDialogProps {
  feedbackType: "family" | "institutional";
  trigger?: React.ReactNode;
}

export const FeedbackShareDialog = ({ feedbackType, trigger }: FeedbackShareDialogProps) => {
  const [open, setOpen] = useState(false);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);

  const feedbackUrl = feedbackType === "family" 
    ? `${window.location.origin}/family-feedback`
    : `${window.location.origin}/institutional-feedback`;

  const feedbackTitle = feedbackType === "family" 
    ? "שאלון משוב למשפחה"
    : "שאלון משוב מוסדי";

  const messageText = feedbackType === "family"
    ? `שלום${recipientName ? ` ${recipientName}` : ""},\n\nמעמותת משעול החיים מזמינים אתכם למלא שאלון משוב קצר שיעזור לנו להמשיך לתמוך במשפחות.\n\nלמילוי השאלון:\n${feedbackUrl}\n\nתודה רבה,\nצוות משעול החיים`
    : `שלום${recipientName ? ` ${recipientName}` : ""},\n\nמעמותת משעול החיים מזמינים אתכם למלא שאלון משוב מוסדי שיעזור לנו לשפר את השירות.\n\nלמילוי השאלון:\n${feedbackUrl}\n\nתודה רבה,\nצוות משעול החיים`;

  const copyLink = () => {
    navigator.clipboard.writeText(feedbackUrl);
    toast.success("הקישור הועתק ללוח");
  };

  const sendWhatsApp = () => {
    const phone = recipientPhone.replace(/\D/g, "").replace(/^0/, "972");
    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = phone 
      ? `https://api.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`
      : `https://api.whatsapp.com/send?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
    toast.success("פתיחת וואטסאפ...");
  };

  const sendEmail = async () => {
    if (!recipientEmail) {
      toast.error("נא להזין כתובת אימייל");
      return;
    }

    setSendingEmail(true);
    try {
      const { error } = await supabase.functions.invoke("send-feedback-link-email", {
        body: {
          recipientEmail,
          recipientName: recipientName || "משתמש יקר",
          feedbackType,
          feedbackUrl,
        },
      });

      if (error) throw error;
      toast.success("האימייל נשלח בהצלחה!");
      setRecipientEmail("");
      setRecipientName("");
    } catch (error: any) {
      console.error("Error sending email:", error);
      toast.error("שגיאה בשליחת האימייל");
    } finally {
      setSendingEmail(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 ml-2" />
            שלח
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-md" dir="rtl">
        <DialogHeader>
          <DialogTitle>שליחת {feedbackTitle}</DialogTitle>
          <DialogDescription>
            שלח את קישור המשוב במייל או בוואטסאפ
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Copy Link */}
          <div className="flex gap-2">
            <Input value={feedbackUrl} readOnly className="text-sm" dir="ltr" />
            <Button variant="outline" size="icon" onClick={copyLink}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>

          <div className="border-t pt-4 space-y-3">
            <div>
              <Label htmlFor="recipientName">שם הנמען (אופציונלי)</Label>
              <Input
                id="recipientName"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="שם הנמען"
              />
            </div>

            {/* WhatsApp */}
            <div>
              <Label htmlFor="phone">מספר וואטסאפ</Label>
              <div className="flex gap-2">
                <Input
                  id="phone"
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  placeholder="05X-XXX-XXXX"
                  dir="ltr"
                />
                <Button 
                  variant="default" 
                  onClick={sendWhatsApp}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <MessageCircle className="h-4 w-4 ml-2" />
                  וואטסאפ
                </Button>
              </div>
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email">כתובת אימייל</Label>
              <div className="flex gap-2">
                <Input
                  id="email"
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="email@example.com"
                  dir="ltr"
                />
                <Button 
                  variant="default" 
                  onClick={sendEmail}
                  disabled={sendingEmail}
                >
                  <Mail className="h-4 w-4 ml-2" />
                  {sendingEmail ? "שולח..." : "מייל"}
                </Button>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="border-t pt-4">
            <Label>תצוגה מקדימה של ההודעה</Label>
            <Textarea
              value={messageText}
              readOnly
              className="mt-2 h-32 text-sm bg-muted"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
