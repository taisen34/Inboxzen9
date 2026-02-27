import { useState } from "react";
import { Link } from "wouter";
import { Mail, Star, Archive, Clock, Settings, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/**
 * Dashboard Page - InboxZen Minimalist Zen Design
 * 
 * Design Philosophy:
 * - Negative space as primary design tool
 * - Sage green (#10B981) for success states
 * - Off-white (#F8F9FA) background with breathing room
 * - Asymmetric card layout with generous margins
 */

interface CategoryCount {
  id: string;
  name: string;
  count: number;
  icon: React.ReactNode;
  color: string;
}

export default function Dashboard() {
  const [categories] = useState<CategoryCount[]>([
    { id: "inbox", name: "Inbox", count: 12, icon: <Mail className="w-6 h-6" />, color: "text-blue-500" },
    { id: "important", name: "Important", count: 5, icon: <Star className="w-6 h-6" />, color: "text-yellow-500" },
    { id: "archived", name: "Archived", count: 48, icon: <Archive className="w-6 h-6" />, color: "text-slate-500" },
    { id: "followup", name: "Follow-up", count: 3, icon: <Clock className="w-6 h-6" />, color: "text-green-500" },
  ]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-lg font-bold text-accent-foreground">Z</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">InboxZen</h1>
          </div>
          <nav className="flex items-center gap-2">
            <Link href="/triage">
              <Button variant="ghost" size="sm">Triage</Button>
            </Link>
            <Link href="/templates">
              <Button variant="ghost" size="sm">Templates</Button>
            </Link>
            <Link href="/reminders">
              <Button variant="ghost" size="sm">Reminders</Button>
            </Link>
            <Button variant="ghost" size="sm" className="ml-2">
              <Settings className="w-4 h-4" />
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 zen-breathing">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-foreground mb-3">
              Welcome back
            </h2>
            <p className="text-lg text-muted-foreground">
              Process your emails faster with smart categorization and templates. 
              Get to inbox zero with calm, intentional actions.
            </p>
          </div>
        </section>

        {/* Category Grid */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">
            Your Categories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/triage?category=${category.id}`}>
                <Card className="zen-card p-6 cursor-pointer hover:shadow-lg transition-all duration-300 group">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${category.color} opacity-80 group-hover:opacity-100 transition-opacity`}>
                      {category.icon}
                    </div>
                    <span className="text-3xl font-display font-bold text-accent">
                      {category.count}
                    </span>
                  </div>
                  <h4 className="font-medium text-foreground">{category.name}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {category.count === 1 ? "email" : "emails"}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/triage">
              <Card className="zen-card p-8 text-center cursor-pointer hover:shadow-lg transition-all duration-300">
                <Mail className="w-8 h-8 mx-auto mb-3 text-blue-500" />
                <h4 className="font-medium text-foreground mb-2">Triage Emails</h4>
                <p className="text-sm text-muted-foreground">
                  Quickly categorize and process your inbox
                </p>
              </Card>
            </Link>
            <Link href="/templates">
              <Card className="zen-card p-8 text-center cursor-pointer hover:shadow-lg transition-all duration-300">
                <BarChart3 className="w-8 h-8 mx-auto mb-3 text-slate-500" />
                <h4 className="font-medium text-foreground mb-2">Use Templates</h4>
                <p className="text-sm text-muted-foreground">
                  Reply faster with pre-built templates
                </p>
              </Card>
            </Link>
            <Link href="/reminders">
              <Card className="zen-card p-8 text-center cursor-pointer hover:shadow-lg transition-all duration-300">
                <Clock className="w-8 h-8 mx-auto mb-3 text-green-500" />
                <h4 className="font-medium text-foreground mb-2">Schedule Reminders</h4>
                <p className="text-sm text-muted-foreground">
                  Never forget important follow-ups
                </p>
              </Card>
            </Link>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mt-16 pt-12 border-t border-border">
          <h3 className="text-2xl font-bold text-foreground mb-6">
            This Week's Progress
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="zen-card p-6">
              <p className="text-sm text-muted-foreground mb-2">Emails Processed</p>
              <p className="text-3xl font-bold text-foreground">47</p>
              <p className="text-xs text-accent mt-2">↑ 12% from last week</p>
            </Card>
            <Card className="zen-card p-6">
              <p className="text-sm text-muted-foreground mb-2">Inbox Zero Days</p>
              <p className="text-3xl font-bold text-accent">3</p>
              <p className="text-xs text-muted-foreground mt-2">Keep it up!</p>
            </Card>
            <Card className="zen-card p-6">
              <p className="text-sm text-muted-foreground mb-2">Avg. Response Time</p>
              <p className="text-3xl font-bold text-foreground">2.5h</p>
              <p className="text-xs text-accent mt-2">↓ 30% faster</p>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container py-8 flex items-center justify-between text-sm text-muted-foreground">
          <p>© 2026 InboxZen. Designed for calm, intentional email management.</p>
          <div className="flex gap-4">
            <button className="hover:text-foreground transition-colors">Privacy</button>
            <button className="hover:text-foreground transition-colors">Terms</button>
            <button className="hover:text-foreground transition-colors">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
