// Static dummy data for the admin dashboard
export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Active" | "Draft" | "Archived";
  image: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Customer";
  status: "Active" | "Inactive";
  joined: string;
  avatar: string;
};

export type Order = {
  id: string;
  customer: string;
  date: string;
  total: number;
  status: "Pending" | "Confirmed" | "Cancelled" | "Delivered";
  items: number;
};

export const seedProducts: Product[] = [
  { id: 1, name: "Aurora Wireless Headphones", category: "Audio", price: 249, stock: 142, status: "Active", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80" },
  { id: 2, name: "Nimbus Smart Watch", category: "Wearables", price: 399, stock: 58, status: "Active", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80" },
  { id: 3, name: "Helios Desk Lamp", category: "Home", price: 89, stock: 220, status: "Active", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200&q=80" },
  { id: 4, name: "Orbit Bluetooth Speaker", category: "Audio", price: 129, stock: 0, status: "Draft", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&q=80" },
  { id: 5, name: "Lumen Camera Mini", category: "Photography", price: 549, stock: 24, status: "Active", image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=200&q=80" },
  { id: 6, name: "Vertex Mechanical Keyboard", category: "Accessories", price: 179, stock: 96, status: "Archived", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&q=80" },
  { id: 7, name: "Pulse Fitness Band", category: "Wearables", price: 79, stock: 312, status: "Active", image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=200&q=80" },
  { id: 8, name: "Echo Studio Monitor", category: "Audio", price: 449, stock: 18, status: "Active", image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=200&q=80" },
];

export const seedUsers: User[] = [
  { id: 1, name: "Ayesha Khan", email: "ayesha@nova.io", role: "Admin", status: "Active", joined: "2024-03-12", avatar: "https://i.pravatar.cc/100?img=47" },
  { id: 2, name: "Marcus Reed", email: "marcus@nova.io", role: "Manager", status: "Active", joined: "2024-05-02", avatar: "https://i.pravatar.cc/100?img=12" },
  { id: 3, name: "Lin Wei", email: "lin@nova.io", role: "Customer", status: "Active", joined: "2024-08-19", avatar: "https://i.pravatar.cc/100?img=32" },
  { id: 4, name: "Sofia Romano", email: "sofia@nova.io", role: "Customer", status: "Inactive", joined: "2024-01-08", avatar: "https://i.pravatar.cc/100?img=24" },
  { id: 5, name: "Daniel Park", email: "daniel@nova.io", role: "Manager", status: "Active", joined: "2024-09-14", avatar: "https://i.pravatar.cc/100?img=14" },
  { id: 6, name: "Priya Nair", email: "priya@nova.io", role: "Customer", status: "Active", joined: "2025-01-22", avatar: "https://i.pravatar.cc/100?img=45" },
  { id: 7, name: "Jonas Müller", email: "jonas@nova.io", role: "Customer", status: "Inactive", joined: "2024-11-03", avatar: "https://i.pravatar.cc/100?img=8" },
];

export const seedOrders: Order[] = [
  { id: "ORD-10421", customer: "Ayesha Khan", date: "2026-05-08", total: 528, status: "Confirmed", items: 3 },
  { id: "ORD-10420", customer: "Marcus Reed", date: "2026-05-08", total: 179, status: "Pending", items: 1 },
  { id: "ORD-10419", customer: "Lin Wei", date: "2026-05-07", total: 1198, status: "Delivered", items: 4 },
  { id: "ORD-10418", customer: "Sofia Romano", date: "2026-05-07", total: 89, status: "Cancelled", items: 1 },
  { id: "ORD-10417", customer: "Daniel Park", date: "2026-05-06", total: 449, status: "Delivered", items: 2 },
  { id: "ORD-10416", customer: "Priya Nair", date: "2026-05-06", total: 308, status: "Confirmed", items: 2 },
  { id: "ORD-10415", customer: "Jonas Müller", date: "2026-05-05", total: 79, status: "Pending", items: 1 },
  { id: "ORD-10414", customer: "Ayesha Khan", date: "2026-05-05", total: 728, status: "Delivered", items: 3 },
];

export const revenueSeries = [
  { month: "Nov", revenue: 24800, orders: 312 },
  { month: "Dec", revenue: 31200, orders: 401 },
  { month: "Jan", revenue: 28900, orders: 365 },
  { month: "Feb", revenue: 34100, orders: 422 },
  { month: "Mar", revenue: 39800, orders: 488 },
  { month: "Apr", revenue: 44200, orders: 540 },
  { month: "May", revenue: 51200, orders: 612 },
];

export const categorySplit = [
  { name: "Audio", value: 34 },
  { name: "Wearables", value: 26 },
  { name: "Home", value: 18 },
  { name: "Photography", value: 12 },
  { name: "Accessories", value: 10 },
];

export const weeklyTraffic = [
  { day: "Mon", visits: 1240, signups: 86 },
  { day: "Tue", visits: 1480, signups: 112 },
  { day: "Wed", visits: 1320, signups: 98 },
  { day: "Thu", visits: 1690, signups: 144 },
  { day: "Fri", visits: 1820, signups: 168 },
  { day: "Sat", visits: 2110, signups: 202 },
  { day: "Sun", visits: 1750, signups: 158 },
];

export const recentActivity = [
  { id: 1, who: "Ayesha Khan", action: "placed an order", target: "ORD-10421", time: "2m ago" },
  { id: 2, who: "Daniel Park", action: "updated product", target: "Aurora Headphones", time: "18m ago" },
  { id: 3, who: "Sofia Romano", action: "cancelled order", target: "ORD-10418", time: "1h ago" },
  { id: 4, who: "Lin Wei", action: "left a 5★ review", target: "Lumen Camera", time: "3h ago" },
  { id: 5, who: "System", action: "auto-archived", target: "Vertex Keyboard", time: "Yesterday" },
];

export const notifications = [
  { id: 1, title: "New order received", body: "ORD-10421 from Ayesha Khan — $528", time: "2 minutes ago", type: "success" as const, read: false },
  { id: 2, title: "Low stock alert", body: "Lumen Camera Mini has only 24 units left", time: "1 hour ago", type: "warning" as const, read: false },
  { id: 3, title: "New user signup", body: "Priya Nair just created an account", time: "3 hours ago", type: "info" as const, read: true },
  { id: 4, title: "Order cancelled", body: "Sofia Romano cancelled ORD-10418", time: "Yesterday", type: "destructive" as const, read: true },
  { id: 5, title: "Weekly report ready", body: "Your analytics summary for week 19 is available", time: "2 days ago", type: "info" as const, read: true },
];
