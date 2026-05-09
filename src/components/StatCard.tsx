import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";

type Props = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta?: number;
  icon: LucideIcon;
  tone?: "primary" | "success" | "warm" | "info";
};

function useCounter(target: number, duration = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return v;
}

const toneMap: Record<NonNullable<Props["tone"]>, string> = {
  primary: "bg-gradient-primary text-primary-foreground",
  success: "bg-gradient-success text-success-foreground",
  warm: "bg-gradient-warm text-warning-foreground",
  info: "bg-info text-info-foreground",
};

export function StatCard({ label, value, prefix = "", suffix = "", delta, icon: Icon, tone = "primary" }: Props) {
  const v = useCounter(value);
  const positive = (delta ?? 0) >= 0;
  return (
    <Card className="group relative overflow-hidden border-border/60 transition-all hover:-translate-y-0.5 hover:shadow-elegant">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {prefix}{v.toLocaleString()}{suffix}
            </p>
            {typeof delta === "number" && (
              <div className={cn("mt-2 inline-flex items-center gap-1 text-xs font-semibold",
                positive ? "text-success" : "text-destructive")}>
                {positive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                {positive ? "+" : ""}{delta}% vs last month
              </div>
            )}
          </div>
          <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl shadow-md transition-transform group-hover:scale-110", toneMap[tone])}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
