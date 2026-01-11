import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownLeft, RefreshCw } from "lucide-react";
import type { PaymentEvent } from "@shared/schema";

interface PaymentEventRowProps {
  event: PaymentEvent;
}

const typeIcons: Record<string, React.ReactNode> = {
  payout: <ArrowUpRight className="w-4 h-4 text-green-500" />,
  payment: <ArrowDownLeft className="w-4 h-4 text-primary" />,
  refund: <RefreshCw className="w-4 h-4 text-yellow-500" />,
};

const statusColors: Record<string, string> = {
  completed: "bg-green-500/10 text-green-500",
  pending: "bg-yellow-500/10 text-yellow-500",
  failed: "bg-red-500/10 text-red-500",
};

export function PaymentEventRow({ event }: PaymentEventRowProps) {
  const isPositive = event.type === "payment";

  return (
    <div
      className="flex items-center gap-4 p-4 border-b border-border last:border-b-0"
      data-testid={`row-payment-${event.id}`}
    >
      <div className="p-2 rounded-md bg-muted">
        {typeIcons[event.type] || typeIcons.payment}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium capitalize">{event.type}</span>
          <Badge variant="outline" className={statusColors[event.status]}>
            {event.status}
          </Badge>
        </div>
        <span className="text-xs text-muted-foreground">{event.timestamp}</span>
      </div>
      <div className="text-right">
        <span
          className={`text-lg font-mono font-semibold ${
            isPositive ? "text-green-500" : "text-foreground"
          }`}
        >
          {isPositive ? "+" : "-"}${event.amount.toLocaleString()}
        </span>
        <div className="text-xs text-muted-foreground">{event.currency}</div>
      </div>
    </div>
  );
}
