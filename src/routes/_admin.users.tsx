import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, Mail, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { StatusBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { seedUsers, type User } from "@/data/seed";

export const Route = createFileRoute("/_admin/users")({
  component: UsersPage,
});

const empty: Omit<User, "id"> = {
  name: "", email: "", role: "Customer", status: "Active",
  joined: new Date().toISOString().slice(0, 10),
  avatar: "https://i.pravatar.cc/100?img=20",
};

function UsersPage() {
  const [users, setUsers] = useState<User[]>(seedUsers);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [draft, setDraft] = useState(empty);
  const [confirm, setConfirm] = useState<User | null>(null);

  const filtered = useMemo(() => users.filter((u) =>
    u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase())
  ), [users, query]);

  const openCreate = () => { setEditing(null); setDraft({ ...empty, avatar: `https://i.pravatar.cc/100?img=${20 + users.length}` }); setOpen(true); };
  const openEdit = (u: User) => { setEditing(u); setDraft(u); setOpen(true); };
  const save = () => {
    if (!draft.name.trim() || !draft.email.trim()) return toast.error("Name and email are required");
    if (editing) {
      setUsers((p) => p.map((u) => u.id === editing.id ? { ...editing, ...draft } : u));
      toast.success("User updated");
    } else {
      const id = Math.max(0, ...users.map((u) => u.id)) + 1;
      setUsers((p) => [{ id, ...draft }, ...p]);
      toast.success("User added");
    }
    setOpen(false);
  };
  const remove = () => {
    if (!confirm) return;
    setUsers((p) => p.filter((u) => u.id !== confirm.id));
    toast.success(`${confirm.name} deleted`);
    setConfirm(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Users & customers</h1>
          <p className="text-sm text-muted-foreground">Manage team members, roles, and access.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate} className="bg-gradient-primary text-primary-foreground shadow-glow">
              <Plus className="h-4 w-4" /> Invite user
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? "Edit user" : "Invite a new user"}</DialogTitle>
              <DialogDescription>They'll receive an invitation email.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="grid gap-2"><Label>Full name</Label>
                <Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              </div>
              <div className="grid gap-2"><Label>Email</Label>
                <Input type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2"><Label>Role</Label>
                  <Select value={draft.role} onValueChange={(v) => setDraft({ ...draft, role: v as User["role"] })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["Admin", "Manager", "Customer"].map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2"><Label>Status</Label>
                  <Select value={draft.status} onValueChange={(v) => setDraft({ ...draft, status: v as User["status"] })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["Active", "Inactive"].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={save} className="bg-gradient-primary text-primary-foreground">{editing ? "Save" : "Send invite"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="gap-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>All users</CardTitle>
              <CardDescription>{filtered.length} accounts</CardDescription>
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search users…" className="h-10 w-full pl-9 md:w-72" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((u) => (
              <article key={u.id} className="group rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-elegant">
                <div className="flex items-start gap-3">
                  <Avatar className="h-12 w-12 ring-2 ring-background">
                    <AvatarImage src={u.avatar} alt={u.name} />
                    <AvatarFallback>{u.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate font-semibold">{u.name}</h3>
                      <StatusBadge status={u.status} />
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      <Mail className="mr-1 inline h-3 w-3" />{u.email}
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <Badge variant="secondary"><ShieldCheck className="mr-1 h-3 w-3" />{u.role}</Badge>
                      <span className="text-muted-foreground">Joined {u.joined}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <Button size="sm" variant="ghost" onClick={() => openEdit(u)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                  <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setConfirm(u)}>
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove user?</AlertDialogTitle>
            <AlertDialogDescription>This permanently deletes <strong>{confirm?.name}</strong>'s account.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={remove} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
