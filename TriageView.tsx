import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Archive, Star, Clock, Trash2, Reply } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/**
 * Triage View Page - InboxZen Minimalist Zen Design
 * 
 * Design Philosophy:
 * - Quick action buttons for email processing
 * - Asymmetric layout with email list and action panel
 * - Sage green success states for completed actions
 * - Breathing room between email items
 */

interface Email {
  id: string;
  from: string;
  subject: string;
  preview: string;
  timestamp: string;
  category?: string;
  isRead: boolean;
}

export default function TriageView() {
  const [emails] = useState<Email[]>([
    {
      id: "1",
      from: "team@company.com",
      subject: "Q1 Planning Meeting - Action Items",
      preview: "Here are the action items from today's meeting. Please review and confirm...",
      timestamp: "2 hours ago",
      isRead: false,
    },
    {
      id: "2",
      from: "client@example.com",
      subject: "Project Update - Timeline Adjustment",
      preview: "We need to discuss the new timeline for the project delivery...",
      timestamp: "4 hours ago",
      isRead: false,
    },
    {
      id: "3",
      from: "hr@company.com",
      subject: "Benefits Enrollment Reminder",
      preview: "Don't forget to complete your benefits enrollment by Friday...",
      timestamp: "1 day ago",
      isRead: true,
    },
    {
      id: "4",
      from: "newsletter@tech.com",
      subject: "Weekly Tech Digest - Feb 26",
      preview: "This week's top stories in technology and innovation...",
      timestamp: "2 days ago",
      isRead: true,
    },
    {
      id: "5",
      from: "feedback@app.com",
      subject: "User Feedback: Feature Request",
      preview: "A user has submitted feedback about the dashboard feature...",
      timestamp: "3 days ago",
      isRead: true,
    },
  ]);

  const [selectedEmail, setSelectedEmail] = useState<Email | null>(emails[0]);
  const [processedEmails, setProcessedEmails] = useState<string[]>([]);

  const handleArchive = (id: string) => {
    setProcessedEmails([...processedEmails, id]);
    const nextEmail = emails.find(e => !processedEmails.includes(e.id) && e.id !== id);
    setSelectedEmail(nextEmail || null);
  };

  const handleMarkImportant = (id: string) => {
    setProcessedEmails([...processedEmails, id]);
    const nextEmail = emails.find(e => !processedEmails.includes(e.id) && e.id !== id);
    setSelectedEmail(nextEmail || null);
  };

  const unprocessedEmails = emails.filter(e => !processedEmails.includes(e.id));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container py-4 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Email Triage</h1>
          <div className="ml-auto text-sm text-muted-foreground">
            {unprocessedEmails.length} remaining
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Email List */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-foreground mb-4">Inbox</h2>
            <div className="space-y-3">
              {unprocessedEmails.map((email) => (
                <Card
                  key={email.id}
                  className={`zen-card p-4 cursor-pointer transition-all duration-200 ${
                    selectedEmail?.id === email.id
                      ? "ring-2 ring-accent shadow-md"
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setSelectedEmail(email)}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" 
                         style={{ backgroundColor: email.isRead ? "#E2E8F0" : "#10B981" }}>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">
                        {email.from}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {email.subject}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {email.timestamp}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Email Detail & Actions */}
          <div className="lg:col-span-2">
            {selectedEmail ? (
              <Card className="zen-card p-8">
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-2">From</p>
                  <p className="font-medium text-foreground mb-4">{selectedEmail.from}</p>
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    {selectedEmail.subject}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {selectedEmail.timestamp}
                  </p>
                </div>

                <div className="zen-divider my-6"></div>

                <div className="mb-8">
                  <p className="text-foreground leading-relaxed">
                    {selectedEmail.preview}
                  </p>
                </div>

                <div className="zen-divider my-6"></div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <p className="text-sm font-medium text-foreground mb-4">Quick Actions</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      onClick={() => handleMarkImportant(selectedEmail.id)}
                      className="zen-button-primary w-full flex items-center justify-center gap-2"
                    >
                      <Star className="w-4 h-4" />
                      Mark Important
                    </Button>
                    <Button
                      onClick={() => handleArchive(selectedEmail.id)}
                      className="zen-button-secondary w-full flex items-center justify-center gap-2"
                    >
                      <Archive className="w-4 h-4" />
                      Archive
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full flex items-center justify-center gap-2"
                    >
                      <Clock className="w-4 h-4" />
                      Snooze
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </Button>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full flex items-center justify-center gap-2 mt-4"
                  >
                    <Reply className="w-4 h-4" />
                    Reply with Template
                  </Button>
                </div>

                {/* Progress */}
                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Progress</p>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${((processedEmails.length) / emails.length) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {processedEmails.length} of {emails.length} processed
                  </p>
                </div>
              </Card>
            ) : (
              <Card className="zen-card p-12 text-center">
                <div className="text-center">
                  <p className="text-lg font-medium text-foreground mb-2">
                    You've processed all emails!
                  </p>
                  <p className="text-muted-foreground mb-6">
                    Great work achieving inbox zen. Your inbox is now organized and ready.
                  </p>
                  <Link href="/">
                    <Button className="zen-button-primary">
                      Back to Dashboard
                    </Button>
                  </Link>
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
