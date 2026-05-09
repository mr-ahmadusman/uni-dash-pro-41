import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Calendar, CheckCircle2, Clock, XCircle, Truck, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import { seedOrders, type Order } from "@/data/seed";

export const Route = createFileRoute("/_admin/orders")({
  component: OrdersPage,
});

const statusList = ["All", "Pending", "Confirmed", "Delivered", "Cancelled"] as const;
const statIcons = { Pending: Clock, Confirmed: CheckCircle2, Delivered: Truck, Cancelled: XCircle } as const;

function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(seedOrders);
  const [tab, setTab] = useState<(typeof statusList)[number]>("All");
  const [date, setDate] = useState("");

  const filtered = useMemo(() => orders.filter((o) =>
    (tab === "All" || o.status === tab) && (!date || o.date === date)
  ), [orders, tab, date]);

  const counts = useMemo(() => ({
    Pending: orders.filter((o) => o.status === "Pending").length,
    Confirmed: orders.filter((o) => o.status === "Confirmed").length,
    Delivered: orders.filter((o) => o.status === "Delivered").length,
    Cancelled: orders.filter((o) => o.status === "Cancelled").length,
  }), [orders]);

  const advance = (o: Order) => {
    const next: Record<Order["status"], Order["status"]> = { Pending: "Confirmed", Confirmed: "Delivered", Delivered: "Delivered", Cancelled: "Cancelled" };
    setOrders((prev) => prev.map((x) => x.id === o.id ? { ...x, status: next[o.status] } : x));
    toast.success(`${o.id} → ${next[o.status]}`);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Orders</h1>
        <p className="text-sm text-muted-foreground">Track, manage, and fulfill customer orders.</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(["Pending", "Confirmed", "Delivered", "Cancelled"] as const).map((s) => {
          const Icon = statIcons[s];
          return (
            <Card key={s} className="border-border/60">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{s}</p>
                  <p className="mt-1 text-2xl font-bold">{counts[s]}</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <Card>
        <CardHeader className="gap-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Order list</CardTitle>
              <CardDescription>{filtered.length} orders match your filters</CardDescription>
            </div>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-10 w-48 pl-9" />
            </div>
          </div>
          <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
            <TabsList className="grid w-full grid-cols-5 md:w-auto md:inline-grid">
              {statusList.map((s) => <TabsTrigger key={s} value={s}>{s}</TabsTrigger>)}
            </TabsList>
            <TabsContent value={tab} />
          </Tabs>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {filtered.map((o) => (
              <li key={o.id} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:shadow-md md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10"><AvatarFallback>{o.customer[0]}</AvatarFallback></Avatar>
                  <div>
                    <p className="font-semibold">{o.id}</p>
                    <p className="text-xs text-muted-foreground">{o.customer} · {o.items} item{o.items > 1 ? "s" : ""} · {o.date}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 md:justify-end">
                  <p className="text-lg font-bold">${o.total}</p>
                  <StatusBadge status={o.status} />
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost"><Eye className="h-4 w-4" /></Button>
                    {o.status !== "Delivered" && o.status !== "Cancelled" && (
                      <Button size="sm" variant="outline" onClick={() => advance(o)}>Advance</Button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <Card className="mt-6 border-dashed bg-muted/30">
            <CardHeader><CardTitle className="text-base">Fulfillment timeline</CardTitle></CardHeader>
            <CardContent>
              <ol className="relative space-y-6 border-l-2 border-border pl-6">
                {[
                  { time: "Today, 14:32", title: "Order ORD-10421 confirmed", desc: "Payment received from Ayesha Khan" },
                  { time: "Today, 12:10", title: "Order ORD-10420 placed", desc: "1 item — awaiting payment" },
                  { time: "Yesterday", title: "Order ORD-10419 delivered", desc: "Signed by recipient" },
                  { time: "Yesterday", title: "Order ORD-10418 cancelled", desc: "Refund issued — $89" },
                ].map((e, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-primary ring-4 ring-background" />
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{e.time}</p>
                    <p className="font-semibold">{e.title}</p>
                    <p className="text-sm text-muted-foreground">{e.desc}</p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
