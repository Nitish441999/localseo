"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { FadeUp } from "@/components/animations";
import { User, Bell, Shield, Palette, Globe, CreditCard } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function SettingsPage() {
  // next-themes hook — gives current theme and setter
  const { theme, setTheme } = useTheme();

  // Avoid hydration mismatch: render switch only on client
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = theme === "dark";

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <FadeUp>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account settings and preferences.
          </p>
        </div>
      </FadeUp>

      {/* Profile Section */}
      <FadeUp delay={0.1}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-foreground">Profile</CardTitle>
                <CardDescription>
                  Manage your personal information
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center">
                <User className="w-10 h-10 text-primary-foreground" />
              </div>
              <div>
                <Button variant="outline" size="sm" className="border-border">
                  Change Avatar
                </Button>
              </div>
            </div>
            <Separator className="bg-border" />
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">
                  Full Name
                </Label>
                <Input
                  id="name"
                  defaultValue="John Doe"
                  className="bg-secondary/50 border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="john@example.com"
                  className="bg-secondary/50 border-border"
                />
              </div>
            </div>
            <Button className="bg-gradient-to-r from-primary to-purple-500 hover:opacity-90">
              Save Changes
            </Button>
          </CardContent>
        </Card>
      </FadeUp>

      {/* Notifications Section */}
      <FadeUp delay={0.15}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-foreground">Notifications</CardTitle>
                <CardDescription>
                  Configure how you receive notifications
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                id: "email-notif",
                label: "Email Notifications",
                description: "Receive updates via email",
                defaultChecked: true,
              },
              {
                id: "push-notif",
                label: "Push Notifications",
                description: "Browser push notifications",
                defaultChecked: true,
              },
              {
                id: "marketing",
                label: "Marketing Emails",
                description: "News and product updates",
                defaultChecked: false,
              },
              {
                id: "weekly",
                label: "Weekly Summary",
                description: "Weekly usage report",
                defaultChecked: true,
              },
            ].map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between py-2"
              >
                <div>
                  <Label htmlFor={item.id} className="text-foreground">
                    {item.label}
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <Switch id={item.id} defaultChecked={item.defaultChecked} />
              </div>
            ))}
          </CardContent>
        </Card>
      </FadeUp>

      {/* Security Section */}
      <FadeUp delay={0.2}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-foreground">Security</CardTitle>
                <CardDescription>Protect your account</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <Label className="text-foreground">
                  Two-Factor Authentication
                </Label>
                <p className="text-sm text-muted-foreground">
                  Add an extra layer of security
                </p>
              </div>
              <Button variant="outline" size="sm" className="border-border">
                Enable
              </Button>
            </div>
            <Separator className="bg-border" />
            <div className="flex items-center justify-between py-2">
              <div>
                <Label className="text-foreground">Change Password</Label>
                <p className="text-sm text-muted-foreground">
                  Update your password regularly
                </p>
              </div>
              <Button variant="outline" size="sm" className="border-border">
                Update
              </Button>
            </div>
          </CardContent>
        </Card>
      </FadeUp>

      {/* Appearance Section — DARK MODE FIXED HERE */}
      <FadeUp delay={0.25}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Palette className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-foreground">Appearance</CardTitle>
                <CardDescription>Customize how NexusAI looks</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <Label className="text-foreground">Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Use dark theme</p>
              </div>
              {/* Only render after mount to avoid hydration mismatch */}
              {mounted && (
                <Switch
                  checked={isDark}
                  onCheckedChange={(checked) =>
                    setTheme(checked ? "dark" : "light")
                  }
                />
              )}
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <Label className="text-foreground">Compact Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Reduce spacing and padding
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </FadeUp>

      {/* Language Section */}
      <FadeUp delay={0.3}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-foreground">
                  Language & Region
                </CardTitle>
                <CardDescription>Set your preferred language</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-foreground">Language</Label>
              <select className="w-full h-10 px-3 rounded-lg bg-secondary/50 border border-border text-foreground">
                <option value="en">English (US)</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">Timezone</Label>
              <select className="w-full h-10 px-3 rounded-lg bg-secondary/50 border border-border text-foreground">
                <option value="pst">Pacific Time (PST)</option>
                <option value="est">Eastern Time (EST)</option>
                <option value="utc">UTC</option>
                <option value="gmt">GMT</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </FadeUp>

      {/* Billing Section */}
      <FadeUp delay={0.35}>
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-foreground">Billing</CardTitle>
                <CardDescription>
                  Manage your subscription and payment methods
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-foreground">Pro Plan</span>
                <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full">
                  Active
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                $49/month - Renews on Jan 1, 2025
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-border">
                Change Plan
              </Button>
              <Button variant="outline" className="border-border">
                Billing History
              </Button>
            </div>
          </CardContent>
        </Card>
      </FadeUp>
    </div>
  );
}
