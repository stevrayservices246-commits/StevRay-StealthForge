import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  testId?: string;
}

export function KPICard({ title, value, change, icon, testId }: KPICardProps) {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  return (
    <Card data-testid={testId}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-muted-foreground">{title}</span>
            <span className="text-2xl font-bold font-mono tracking-tight">
              {value}
            </span>
            <div className="flex items-center gap-1 mt-1">
              {isNeutral ? (
                <Minus className="w-3 h-3 text-muted-foreground" />
              ) : isPositive ? (
                <TrendingUp className="w-3 h-3 text-green-500" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-500" />
              )}
              <span
                className={`text-xs font-medium ${
                  isNeutral
                    ? "text-muted-foreground"
                    : isPositive
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {isNeutral ? "No change" : `${isPositive ? "+" : ""}${change}%`}
              </span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </div>
          <div className="p-3 rounded-md bg-primary/10 text-primary">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
