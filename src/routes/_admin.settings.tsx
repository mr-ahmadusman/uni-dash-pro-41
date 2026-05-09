import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Camera, Save, Lock, Bell, Palette, User as UserIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/context/theme";
import { toast } from "sonner";

export const Route = createFileRoute("/_admin/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, toggle } = useTheme();
  const [profile, setProfile] = useState({ name: "Ayesha Khan", email: "ayesha@nova.io", title: "Super Admin", bio: "Building beautiful commerce experiences." });
  const [prefs, setPrefs] = useState({ emailOrders: true, emailWeekly: true, pushAll: false, marketing: false });
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });

  const saveProfile = () => toast.success("Profile saved successfully");
  const savePrefs = () => toast.success("Preferences updated");
  const changePw = () => {
    if (pw.next.length < 8) return toast.error("Password must be at least 8 characters");
    if (pw.next !== pw.confirm) return toast.error("Passwords don't match");
    setPw({ current: "", next: "", confirm: "" });
    toast.success("Password changed");
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your profile, preferences, and security.</p>
      </header>

      <Tabs defaultValue="profile">
        <TabsList className="grid w-full grid-cols-2 md:w-auto md:grid-cols-4">
          <TabsTrigger value="profile"><UserIcon className="h-4 w-4" /> Profile</TabsTrigger>
          <TabsTrigger value="appearance"><Palette className="h-4 w-4" /> Appearance</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="h-4 w-4" /> Notifications</TabsTrigger>
          <TabsTrigger value="security"><Lock className="h-4 w-4" /> Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Profile information</CardTitle><CardDescription>This will be shown to your team.</CardDescription></CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar className="h-20 w-20 ring-2 ring-border">
                    <AvatarImage src="https://i.pravatar.cc/200?img=47" />
                    <AvatarFallback>AK</AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-md" aria-label="Upload avatar">
                    <Camera className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div>
                  <p className="font-semibold">{profile.name}</p>
                  <p className="text-sm text-muted-foreground">{profile.title}</p>
                  <Button size="sm" variant="outline" className="mt-2">Upload new photo</Button>
                </div>
              </div>
              <Separator />
              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2"><Label>Full name</Label><Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div>
                <div className="grid gap-2"><Label>Email</Label><Input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></div>
                <div className="grid gap-2 md:col-span-2"><Label>Title</Label><Input value={profile.title} onChange={(e) => setProfile({ ...profile, title: e.target.value })} /></div>
                <div className="grid gap-2 md:col-span-2"><Label>Bio</Label><Textarea rows={4} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></div>
              </div>
              <div className="flex justify-end">
                <Button onClick={saveProfile} className="bg-gradient-primary text-primary-foreground"><Save className="h-4 w-4" /> Save changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Appearance</CardTitle><CardDescription>Customize how Nova Admin looks.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <Row title="Dark mode" desc="Switch to a low-light theme.">
                <Switch checked={theme === "dark"} onCheckedChange={toggle} />
              </Row>
              <Row title="Compact tables" desc="Use denser spacing in data tables."><Switch defaultChecked /></Row>
              <Row title="Reduce motion" desc="Minimize animations and transitions."><Switch /></Row>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Notification preferences</CardTitle><CardDescription>Choose what you want to be notified about.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <Row title="New orders (email)" desc="Get an email for each new order."><Switch checked={prefs.emailOrders} onCheckedChange={(v) => setPrefs({ ...prefs, emailOrders: v })} /></Row>
              <Row title="Weekly digest" desc="Sales summary every Monday morning."><Switch checked={prefs.emailWeekly} onCheckedChange={(v) => setPrefs({ ...prefs, emailWeekly: v })} /></Row>
              <Row title="Push notifications" desc="Receive alerts on your device."><Switch checked={prefs.pushAll} onCheckedChange={(v) => setPrefs({ ...prefs, pushAll: v })} /></Row>
              <Row title="Product updates" desc="Marketing emails about new features."><Switch checked={prefs.marketing} onCheckedChange={(v) => setPrefs({ ...prefs, marketing: v })} /></Row>
              <div className="flex justify-end pt-2"><Button onClick={savePrefs} className="bg-gradient-primary text-primary-foreground"><Save className="h-4 w-4" /> Save preferences</Button></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Change password</CardTitle><CardDescription>Use at least 8 characters with mixed case.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2"><Label>Current password</Label><Input type="password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} /></div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2"><Label>New password</Label><Input type="password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} /></div>
                <div className="grid gap-2"><Label>Confirm new password</Label><Input type="password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} /></div>
              </div>
              <Separator className="my-2" />
              <Row title="Two-factor authentication" desc="Require a code in addition to your password."><Switch defaultChecked /></Row>
              <Row title="Session timeout" desc="Auto sign-out after 30 minutes idle."><Switch /></Row>
              <div className="flex justify-end pt-2"><Button onClick={changePw} className="bg-gradient-primary text-primary-foreground"><Lock className="h-4 w-4" /> Update password</Button></div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Row({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card/50 p-4">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </div>
      {children}
    </div>
  );
}
