import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function MetricCard({
  title,
  value,
  detail,
  icon: Icon,
  tone = "primary",
  progress
}: {
  title: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone?: "primary" | "accent" | "cyan" | "neutral";
  progress?: number;
}) {
  const toneClass = {
    primary: "text-primary",
    accent: "text-amber-700",
    cyan: "text-cyan-700",
    neutral: "text-muted-foreground"
  }[tone];

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="mt-2 truncate text-2xl font-semibold tracking-tight">{value}</p>
          </div>
          <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-md border bg-background", toneClass)}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        {typeof progress === "number" ? <Progress value={progress} className="mt-4" /> : null}
        <p className="mt-3 text-xs leading-5 text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}
