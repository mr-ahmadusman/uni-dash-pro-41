import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, CheckCheck, Trash2, AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { notifications as seed } from "@/data/seed";

export const Route = createFileRoute("/_admin/notifications")({
  component: NotificationsPage,
});

const iconMap = { success: CheckCircle2, warning: AlertTriangle, info: Info, destructive: XCircle };
const toneMap = {
  success: "bg-success/10 text-success",
  warning: "bg-warning/20 text-warning-foreground",
  info: "bg-info/10 text-info",
  destructive: "bg-destructive/10 text-destructive",
};

function NotificationsPage() {
  const [items, setItems] = useState(seed);
  const unread = items.filter((i) => !i.read).length;

  const markAll = () => { setItems((p) => p.map((i) => ({ ...i, read: true }))); toast.success("All notifications marked as read"); };
  const remove = (id: number) => { setItems((p) => p.filter((i) => i.id !== id)); toast.success("Notification dismissed"); };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Notifications</h1>
          <p className="text-sm text-muted-foreground">{unread > 0 ? `${unread} unread` : "You're all caught up"}</p>
        </div>
        <Button variant="outline" onClick={markAll} disabled={unread === 0}>
          <CheckCheck className="h-4 w-4" /> Mark all as read
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inbox</CardTitle>
          <CardDescription>System alerts, orders, and team activity</CardDescription>
        </CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                <Bell className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold">No notifications</h3>
              <p className="text-sm text-muted-foreground">When something happens, you'll see it here.</p>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((n) => {
                const Icon = iconMap[n.type];
                return (
                  <li key={n.id} className={cn("flex items-start gap-4 py-4 transition-colors hover:bg-muted/30", !n.read && "bg-primary/5")}>
                    <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", toneMap[n.type])}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{n.title}</h4>
                        {!n.read && <Badge variant="secondary" className="h-5">new</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground">{n.body}</p>
                      <span className="text-xs text-muted-foreground">{n.time}</span>
                    </div>
                    <Button size="icon" variant="ghost" onClick={() => remove(n.id)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
