import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Plus, Copy, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

/**
 * Templates Page - InboxZen Minimalist Zen Design
 * 
 * Design Philosophy:
 * - Template library with variable support
 * - Clean card-based layout for each template
 * - Sage green accent for actions
 * - Breathing room between template cards
 */

interface Template {
  id: string;
  name: string;
  subject: string;
  body: string;
  variables: string[];
  category: string;
}

export default function Templates() {
  const [templates, setTemplates] = useState<Template[]>([
    {
      id: "1",
      name: "Meeting Confirmation",
      subject: "Confirming our meeting on {{date}}",
      body: "Hi {{name}},\n\nI'm confirming our meeting scheduled for {{date}} at {{time}}.\n\nLooking forward to speaking with you.\n\nBest regards",
      variables: ["name", "date", "time"],
      category: "Meetings",
    },
    {
      id: "2",
      name: "Project Update",
      subject: "Project {{project_name}} - Status Update",
      body: "Hi {{recipient}},\n\nHere's the latest update on {{project_name}}:\n\n{{update_content}}\n\nPlease let me know if you have any questions.\n\nBest regards",
      variables: ["recipient", "project_name", "update_content"],
      category: "Work",
    },
    {
      id: "3",
      name: "Follow-up",
      subject: "Following up on {{topic}}",
      body: "Hi {{name}},\n\nI wanted to follow up on {{topic}} from our previous conversation.\n\n{{message}}\n\nPlease let me know your thoughts.\n\nBest regards",
      variables: ["name", "topic", "message"],
      category: "Follow-up",
    },
    {
      id: "4",
      name: "Out of Office",
      subject: "Out of Office: {{return_date}}",
      body: "Thank you for your email. I'm currently out of the office and will return on {{return_date}}.\n\nFor urgent matters, please contact {{contact_person}} at {{contact_email}}.\n\nBest regards",
      variables: ["return_date", "contact_person", "contact_email"],
      category: "Auto-reply",
    },
  ]);

  const [newTemplate, setNewTemplate] = useState({
    name: "",
    subject: "",
    body: "",
  });

  const handleAddTemplate = () => {
    if (newTemplate.name && newTemplate.subject && newTemplate.body) {
      const variables = extractVariables(newTemplate.body + " " + newTemplate.subject);
      setTemplates([
        ...templates,
        {
          id: Date.now().toString(),
          ...newTemplate,
          variables,
          category: "Custom",
        },
      ]);
      setNewTemplate({ name: "", subject: "", body: "" });
    }
  };

  const extractVariables = (text: string): string[] => {
    const regex = /\{\{(\w+)\}\}/g;
    const matches = text.match(regex) || [];
    const uniqueVars = new Set(matches.map(m => m.replace(/\{\{|\}\}/g, "")));
    return Array.from(uniqueVars);
  };

  const handleDeleteTemplate = (id: string) => {
    setTemplates(templates.filter(t => t.id !== id));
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
            <h1 className="text-2xl font-bold text-foreground">Templates</h1>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="zen-button-primary">
                <Plus className="w-4 h-4 mr-2" />
                New Template
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl">Create Template</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Template Name</label>
                  <Input
                    placeholder="e.g., Meeting Confirmation"
                    value={newTemplate.name}
                    onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Subject Line</label>
                  <Input
                    placeholder={`e.g., Meeting on {{date}}`}
                    value={newTemplate.subject}
                    onChange={(e) => setNewTemplate({ ...newTemplate, subject: e.target.value })}
                    className="mt-1"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Use {`{{variable}}`} for dynamic content
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Body</label>
                  <Textarea
                    placeholder={`Hi {{name}},\n\nYour message here...`}
                    value={newTemplate.body}
                    onChange={(e) => setNewTemplate({ ...newTemplate, body: e.target.value })}
                    className="mt-1 min-h-32"
                  />
                </div>
                <div className="flex gap-3 justify-end pt-4">
                  <DialogTrigger asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogTrigger>
                  <Button
                    className="zen-button-primary"
                    onClick={handleAddTemplate}
                  >
                    Create Template
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        <div className="mb-8">
          <p className="text-muted-foreground">
            Create and manage email templates with variable support. Use {`{{variable}}`} syntax 
            to create dynamic content that adapts to each email.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="space-y-6">
          {templates.map((template) => (
            <Card key={template.id} className="zen-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">
                    {template.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {template.category}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteTemplate(template.id)}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>

              <div className="bg-secondary rounded-lg p-4 mb-4">
                <p className="text-sm font-medium text-foreground mb-2">Subject:</p>
                <p className="text-sm text-foreground font-mono">{template.subject}</p>
              </div>

              <div className="bg-secondary rounded-lg p-4 mb-4">
                <p className="text-sm font-medium text-foreground mb-2">Body:</p>
                <p className="text-sm text-foreground whitespace-pre-wrap line-clamp-3">
                  {template.body}
                </p>
              </div>

              {template.variables.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {template.variables.map((variable) => (
                    <span
                      key={variable}
                      className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {`{{${variable}}}`}
                    </span>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Tips Section */}
        <Card className="zen-card p-8 mt-12 bg-secondary/30">
          <h3 className="text-lg font-bold text-foreground mb-4">
            Tips for Better Templates
          </h3>
          <ul className="space-y-2 text-sm text-foreground">
            <li>• Use {`{{variable}}`} syntax for any dynamic content</li>
            <li>• Keep templates concise and professional</li>
            <li>• Test templates before using them in production</li>
            <li>• Organize templates by category for easy access</li>
            <li>• Use clear variable names like {`{{client_name}}`} instead of {`{{x}}`}</li>
          </ul>
        </Card>
      </main>
    </div>
  );
}
