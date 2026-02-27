import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Plus, Clock, Trash2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

/**
 * Reminders Page - InboxZen Minimalist Zen Design
 * 
 * Design Philosophy:
 * - Follow-up reminder scheduler with date/time support
 * - Clean card layout for each reminder
 * - Sage green for completed reminders
 * - Breathing space between reminder cards
 */

interface Reminder {
  id: string;
  emailFrom: string;
  subject: string;
  dueDate: string;
  dueTime: string;
  notes: string;
  completed: boolean;
}

export default function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: "1",
      emailFrom: "client@example.com",
      subject: "Project Proposal - Awaiting Feedback",
      dueDate: "2026-02-28",
      dueTime: "10:00",
      notes: "Follow up on the proposal sent last week",
      completed: false,
    },
    {
      id: "2",
      emailFrom: "team@company.com",
      subject: "Q1 Budget Review",
      dueDate: "2026-03-05",
      dueTime: "14:00",
      notes: "Prepare budget report before meeting",
      completed: false,
    },
    {
      id: "3",
      emailFrom: "hr@company.com",
      subject: "Performance Review Scheduled",
      dueDate: "2026-03-10",
      dueTime: "09:00",
      notes: "Review feedback and prepare discussion points",
      completed: false,
    },
  ]);

  const [newReminder, setNewReminder] = useState({
    emailFrom: "",
    subject: "",
    dueDate: "",
    dueTime: "09:00",
    notes: "",
  });

  const handleAddReminder = () => {
    if (newReminder.emailFrom && newReminder.subject && newReminder.dueDate) {
      setReminders([
        ...reminders,
        {
          id: Date.now().toString(),
          ...newReminder,
          completed: false,
        },
      ]);
      setNewReminder({
        emailFrom: "",
        subject: "",
        dueDate: "",
        dueTime: "09:00",
        notes: "",
      });
    }
  };

  const handleCompleteReminder = (id: string) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, completed: true } : r));
  };

  const handleDeleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const upcomingReminders = reminders.filter(r => !r.completed).sort((a, b) => {
    const dateA = new Date(`${a.dueDate}T${a.dueTime}`);
    const dateB = new Date(`${b.dueDate}T${b.dueTime}`);
    return dateA.getTime() - dateB.getTime();
  });

  const completedReminders = reminders.filter(r => r.completed);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-foreground">Follow-up Reminders</h1>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="zen-button-primary">
                <Plus className="w-4 h-4 mr-2" />
                New Reminder
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl">Schedule Reminder</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Email From</label>
                  <Input
                    placeholder="e.g., client@example.com"
                    value={newReminder.emailFrom}
                    onChange={(e) => setNewReminder({ ...newReminder, emailFrom: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Subject</label>
                  <Input
                    placeholder="e.g., Project Proposal - Awaiting Feedback"
                    value={newReminder.subject}
                    onChange={(e) => setNewReminder({ ...newReminder, subject: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Due Date</label>
                    <Input
                      type="date"
                      value={newReminder.dueDate}
                      onChange={(e) => setNewReminder({ ...newReminder, dueDate: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Time</label>
                    <Input
                      type="time"
                      value={newReminder.dueTime}
                      onChange={(e) => setNewReminder({ ...newReminder, dueTime: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Notes</label>
                  <Textarea
                    placeholder="Add any notes about this follow-up..."
                    value={newReminder.notes}
                    onChange={(e) => setNewReminder({ ...newReminder, notes: e.target.value })}
                    className="mt-1 min-h-24"
                  />
                </div>
                <div className="flex gap-3 justify-end pt-4">
                  <DialogTrigger asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogTrigger>
                  <Button
                    className="zen-button-primary"
                    onClick={handleAddReminder}
                  >
                    Schedule Reminder
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        {/* Upcoming Reminders */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Upcoming Reminders
          </h2>
          {upcomingReminders.length > 0 ? (
            <div className="space-y-4">
              {upcomingReminders.map((reminder) => (
                <Card key={reminder.id} className="zen-card p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Clock className="w-5 h-5 text-blue-500" />
                        <h3 className="text-lg font-bold text-foreground">
                          {reminder.subject}
                        </h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        From: {reminder.emailFrom}
                      </p>
                      <div className="flex items-center gap-4 mb-3">
                        <span className="inline-block bg-secondary px-3 py-1 rounded-full text-sm font-medium text-foreground">
                          {formatDate(reminder.dueDate)} at {reminder.dueTime}
                        </span>
                      </div>
                      {reminder.notes && (
                        <p className="text-sm text-foreground bg-secondary/30 p-3 rounded-lg">
                          {reminder.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCompleteReminder(reminder.id)}
                      >
                        <CheckCircle2 className="w-5 h-5 text-accent" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteReminder(reminder.id)}
                      >
                        <Trash2 className="w-5 h-5 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="zen-card p-12 text-center">
              <Clock className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-medium text-foreground mb-2">No upcoming reminders</p>
              <p className="text-muted-foreground">
                Schedule a reminder to stay on top of important follow-ups
              </p>
            </Card>
          )}
        </section>

        {/* Completed Reminders */}
        {completedReminders.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Completed
            </h2>
            <div className="space-y-4">
              {completedReminders.map((reminder) => (
                <Card key={reminder.id} className="zen-card p-6 opacity-75">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CheckCircle2 className="w-5 h-5 text-accent" />
                        <h3 className="text-lg font-bold text-foreground line-through">
                          {reminder.subject}
                        </h3>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        From: {reminder.emailFrom}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteReminder(reminder.id)}
                    >
                      <Trash2 className="w-5 h-5 text-destructive" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Tips Section */}
        <Card className="zen-card p-8 mt-12 bg-secondary/30">
          <h3 className="text-lg font-bold text-foreground mb-4">
            Best Practices for Follow-ups
          </h3>
          <ul className="space-y-2 text-sm text-foreground">
            <li>• Set reminders 24 hours before important deadlines</li>
            <li>• Use clear subject lines to identify the email topic</li>
            <li>• Add notes to remind yourself of context or action items</li>
            <li>• Schedule reminders during your peak productivity hours</li>
            <li>• Review completed reminders to track your follow-up success</li>
          </ul>
        </Card>
      </main>
    </div>
  );
}
