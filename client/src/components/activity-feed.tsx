import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Activity,
  DollarSign,
  Zap,
  Users,
  Database,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

interface ActivityItem {
  id: string;
  type: string;
  message: string;
  timestamp: string;
}

interface ActivityFeedProps {
  activities: ActivityItem[];
}

const typeIcons: Record<string, React.ReactNode> = {
  revenue: <DollarSign className="w-4 h-4 text-green-500" />,
  automation: <Zap className="w-4 h-4 text-primary" />,
  va: <Users className="w-4 h-4 text-blue-500" />,
  backup: <Database className="w-4 h-4 text-purple-500" />,
  error: <AlertCircle className="w-4 h-4 text-red-500" />,
  success: <CheckCircle className="w-4 h-4 text-green-500" />,
};

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card data-testid="card-activity-feed">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-muted-foreground" />
          <CardTitle className="text-base">Recent Activity</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[300px]">
          <div className="px-6 pb-4">
            {activities.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <Activity className="w-8 h-8 mb-2 opacity-50" />
                <span className="text-sm">No recent activity</span>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute left-3 top-2 bottom-2 w-px bg-border" />
                {activities.map((activity, index) => (
                  <div
                    key={activity.id}
                    className="relative pl-8 pb-4 last:pb-0"
                    data-testid={`activity-item-${activity.id}`}
                  >
                    <div className="absolute left-0 top-1 p-1 rounded-full bg-card border border-border">
                      {typeIcons[activity.type] || typeIcons.success}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm">{activity.message}</span>
                      <span className="text-xs text-muted-foreground">
                        {activity.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
