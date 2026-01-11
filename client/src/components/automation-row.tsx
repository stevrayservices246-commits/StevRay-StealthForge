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

const statusLabels: Record<string, string> = {
  idle: "Idle",
  running: "Running",
  completed: "Completed",
  failed: "Failed",
};

export function AutomationRow({ task, onToggle, onRun }: AutomationRowProps) {
  return (
    <div
      className="flex items-center gap-4 p-4 border-b border-border last:border-b-0"
      data-testid={`row-automation-${task.id}`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {statusIcons[task.status]}
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium truncate">{task.name}</span>
          <span className="text-xs text-muted-foreground">{task.schedule}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="text-xs">
          {task.type}
        </Badge>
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
          disabled={task.status === "running"}
          data-testid={`button-run-${task.id}`}
        >
          {task.status === "running" ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
