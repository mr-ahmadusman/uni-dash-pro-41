import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Sparkles, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@nova.io");
  const [password, setPassword] = useState("admin123");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Enter a valid email address";
    if (password.length < 6) errs.password = "Password must be at least 6 characters";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Welcome back, Ayesha!");
      navigate({ to: "/dashboard" });
    }, 900);
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background p-4">
      <div className="absolute inset-0 -z-10 bg-gradient-primary opacity-90" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,white_0,transparent_40%),radial-gradient(circle_at_80%_80%,white_0,transparent_40%)] opacity-20" />

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-card shadow-elegant md:grid-cols-2">
        <aside className="relative hidden flex-col justify-between bg-gradient-primary p-10 text-primary-foreground md:flex">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold">Nova Admin</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold leading-tight">Run your storefront with confidence.</h2>
            <p className="mt-3 max-w-sm text-sm text-primary-foreground/80">
              Real-time analytics, beautiful CRUD workflows, and team controls — all in one premium console.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs">
              <div className="rounded-lg bg-white/10 p-3 backdrop-blur"><p className="text-xl font-bold">12k+</p><p className="opacity-70">Orders / mo</p></div>
              <div className="rounded-lg bg-white/10 p-3 backdrop-blur"><p className="text-xl font-bold">99.9%</p><p className="opacity-70">Uptime</p></div>
              <div className="rounded-lg bg-white/10 p-3 backdrop-blur"><p className="text-xl font-bold">4.9★</p><p className="opacity-70">Reviews</p></div>
            </div>
          </div>
          <p className="text-xs opacity-70">© 2026 Nova Commerce, Inc.</p>
        </aside>

        <section className="p-8 md:p-12">
          <header className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight">Sign in to your dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">Use your admin credentials to continue.</p>
          </header>

          <form onSubmit={submit} className="space-y-5" noValidate>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" type="email" autoComplete="email" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 pl-9" placeholder="you@company.com" />
              </div>
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs font-medium text-primary hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" type={show ? "text" : "password"} autoComplete="current-password"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  className="h-11 px-9" placeholder="••••••••" />
                <button type="button" onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={show ? "Hide password" : "Show password"}>
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
            </div>

            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={remember} onCheckedChange={(v) => setRemember(Boolean(v))} />
              <span className="text-muted-foreground">Remember me on this device</span>
            </label>

            <Button type="submit" disabled={loading}
              className="h-11 w-full bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-95">
              {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Signing in…</>) : "Sign in"}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/dashboard" className="font-medium text-primary hover:underline">Continue as guest</Link>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
