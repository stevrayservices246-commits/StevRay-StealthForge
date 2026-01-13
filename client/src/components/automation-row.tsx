import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Play, Pause, Clock, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import type { AutomationTask } from "@shared/schema";

interface AutomationRowProps {
  task: AutomationTask;
  onToggle?: (id: string, enabled: boolean) => void;
  onRun?: (id: string) => void;
}

const statusIcons: Record<string, React.ReactNode> = {
  idle: <Clock className="w-4 h-4 text-muted-foreground" />,
  running: <Loader2 className="w-4 h-4 text-primary animate-spin" />,
  completed: <CheckCircle className="w-4 h-4 text-green-500" />,
  failed: <AlertCircle className="w-4 h-4 text-red-500" />,
};

const typeLabels: Record<string, string> = {
  content_publishing: "Content Publishing",
  affiliate_check: "Affiliate Check",
  inventory_sync: "Inventory Sync",
  sheets_sync: "Sheets Sync",
  report_generation: "Reports",
  content_syndication: "Syndication",
  ads_optimizer: "Ads Optimizer",
  supplier_crawler: "Supplier Crawler",
  data_harvester: "Data Harvester",
  product_ingestion: "Product Ingestion",
  lead_scoring: "Lead Scoring",
  contract_management: "Contracts",
  compliance_checker: "Compliance",
  pricing_optimizer: "Pricing",
  payment_reconciliation: "Reconciliation",
  affiliate_payout: "Payouts",
  subscription_renewal: "Renewals",
  anomaly_detection: "Anomaly Detection",
  churn_predictor: "Churn Predictor",
  capacity_planner: "Capacity Planner",
};

export function AutomationRow({ task, onToggle, onRun }: AutomationRowProps) {
  const isRunning = task.status === "running";
  
  return (
    <div
      className="flex items-center gap-4 p-4 hover-elevate"
      data-testid={`row-automation-${task.id}`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {statusIcons[task.status]}
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium truncate">{task.name}</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{task.schedule}</span>
            <Badge variant="outline" className="text-xs h-5">
              {typeLabels[task.type] || task.type}
            </Badge>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end text-xs text-muted-foreground">
        <span>Last: {task.lastRun || "Never"}</span>
        <span>Next: {task.nextRun || "N/A"}</span>
      </div>
      <div className="flex items-center gap-2">
        <Switch
          checked={task.isEnabled}
          onCheckedChange={(checked) => onToggle?.(task.id, checked)}
          data-testid={`switch-automation-${task.id}`}
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onRun?.(task.id)}
          disabled={isRunning}
          data-testid={`button-run-${task.id}`}
        >
          {isRunning ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
