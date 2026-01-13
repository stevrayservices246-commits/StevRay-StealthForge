import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Database,
  Cloud,
  HardDrive,
  Play,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import type { BackupJob } from "@shared/schema";

interface BackupJobCardProps {
  job: BackupJob;
  onRun?: (id: string) => void;
}

const typeIcons: Record<string, React.ReactNode> = {
  database: <Database className="w-5 h-5" />,
  files: <HardDrive className="w-5 h-5" />,
  cloud: <Cloud className="w-5 h-5" />,
  full: <HardDrive className="w-5 h-5" />,
  payments: <Database className="w-5 h-5" />,
  analytics: <Database className="w-5 h-5" />,
  va_logs: <HardDrive className="w-5 h-5" />,
  automation: <HardDrive className="w-5 h-5" />,
  api_data: <Cloud className="w-5 h-5" />,
  leads: <Database className="w-5 h-5" />,
};

const typeLabels: Record<string, string> = {
  database: "Database",
  files: "Files",
  cloud: "Cloud",
  full: "Full System",
  payments: "Payment Records",
  analytics: "Revenue Analytics",
  va_logs: "VA Work Logs",
  automation: "Automation Configs",
  api_data: "API Data",
  leads: "Lead Database",
};

const statusIcons: Record<string, React.ReactNode> = {
  idle: <Clock className="w-4 h-4" />,
  running: <Loader2 className="w-4 h-4 animate-spin" />,
  completed: <CheckCircle className="w-4 h-4 text-green-500" />,
  failed: <AlertCircle className="w-4 h-4 text-red-500" />,
};

export function BackupJobCard({ job, onRun }: BackupJobCardProps) {
  const isRunning = job.status === "running";

  return (
    <Card data-testid={`card-backup-${job.id}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-md bg-primary/10 text-primary">
            {typeIcons[job.type] || typeIcons.files}
          </div>
          <div className="flex flex-col">
            <CardTitle className="text-base font-semibold">{job.name}</CardTitle>
            <span className="text-xs text-muted-foreground">
              {typeLabels[job.type] || job.type} backup
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {statusIcons[job.status]}
          <Badge variant={job.isEnabled ? "default" : "secondary"}>
            {job.isEnabled ? "Enabled" : "Disabled"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {isRunning && (
          <div className="mb-4">
            <Progress value={45} className="h-2" />
            <span className="text-xs text-muted-foreground mt-1">
              Backing up... 45%
            </span>
          </div>
        )}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">Schedule</span>
            <span className="font-medium">{job.schedule}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">Size</span>
            <span className="font-medium font-mono">{job.size || "N/A"}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">Last Backup</span>
            <span className="font-medium">{job.lastBackup || "Never"}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">Next Backup</span>
            <span className="font-medium">{job.nextBackup || "N/A"}</span>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full mt-4"
          onClick={() => onRun?.(job.id)}
          disabled={isRunning}
          data-testid={`button-backup-run-${job.id}`}
        >
          {isRunning ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Running...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Run Now
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
