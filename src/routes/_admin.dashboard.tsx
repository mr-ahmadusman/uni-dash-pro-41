import { createFileRoute, Link } from "@tanstack/react-router";
import {
  DollarSign, Users, ShoppingBag, Star, ArrowRight, Plus, Download, Sparkles,
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar,
} from "recharts";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/StatusBadge";
import { revenueSeries, weeklyTraffic, seedOrders, recentActivity } from "@/data/seed";

export const Route = createFileRoute("/_admin/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-primary p-6 text-primary-foreground shadow-glow md:p-8">
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-8 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> Welcome back
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Good evening, Ayesha 👋</h1>
            <p className="mt-2 max-w-lg text-sm text-primary-foreground/80">
              Here's what's happening with your store today. Revenue is up 18% from last week.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className="bg-white/15 text-primary-foreground backdrop-blur hover:bg-white/25">
              <Download className="h-4 w-4" /> Export
            </Button>
            <Button asChild className="bg-white text-primary hover:bg-white/90">
              <Link to="/products"><Plus className="h-4 w-4" /> New product</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total revenue" value={51280} prefix="$" delta={18.2} icon={DollarSign} tone="primary" />
        <StatCard label="Total users" value={8420} delta={4.1} icon={Users} tone="success" />
        <StatCard label="Total orders" value={612} delta={9.7} icon={ShoppingBag} tone="info" />
        <StatCard label="Avg. rating" value={4.9} suffix="/5" delta={2.3} icon={Star} tone="warm" />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Revenue overview</CardTitle>
              <CardDescription>Monthly performance · last 7 months</CardDescription>
            </div>
            <Button variant="outline" size="sm">This year</Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueSeries} margin={{ left: -12, right: 8 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Goals this month</CardTitle>
            <CardDescription>Progress toward Q2 targets</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {[
              { label: "Revenue target", value: 78, hint: "$51.2k of $65k" },
              { label: "New customers", value: 64, hint: "640 of 1,000" },
              { label: "Order volume", value: 92, hint: "612 of 660" },
              { label: "Retention", value: 48, hint: "48% repeat buyers" },
            ].map((g) => (
              <div key={g.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium">{g.label}</span>
                  <span className="text-muted-foreground">{g.hint}</span>
                </div>
                <Progress value={g.value} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent orders</CardTitle>
              <CardDescription>Latest 5 transactions across your store</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/orders">View all <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {seedOrders.slice(0, 5).map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="font-medium">{o.id}</TableCell>
                    <TableCell>{o.customer}</TableCell>
                    <TableCell><StatusBadge status={o.status} /></TableCell>
                    <TableCell className="text-right font-semibold">${o.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity feed</CardTitle>
            <CardDescription>Live updates from your team</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {recentActivity.map((a) => (
                <li key={a.id} className="flex items-start gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={`https://i.pravatar.cc/100?u=${a.who}`} alt={a.who} />
                    <AvatarFallback>{a.who[0]}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{a.who}</span>{" "}
                      <span className="text-muted-foreground">{a.action}</span>{" "}
                      <span className="font-medium">{a.target}</span>
                    </p>
                    <span className="text-xs text-muted-foreground">{a.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Weekly traffic</CardTitle>
            <CardDescription>Visits and signups over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={weeklyTraffic} margin={{ left: -12, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Bar dataKey="visits" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="signups" fill="var(--color-chart-2)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
