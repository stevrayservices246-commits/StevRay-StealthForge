import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, AlertCircle } from "lucide-react";
import type { VATask, VAProfile } from "@shared/schema";

interface TaskCardProps {
  task: VATask;
  assignee?: VAProfile;
  onDragStart?: () => void;
}

const priorityColors: Record<string, string> = {
  high: "text-red-500 bg-red-500/10",
  medium: "text-yellow-500 bg-yellow-500/10",
  low: "text-green-500 bg-green-500/10",
};

export function TaskCard({ task, assignee, onDragStart }: TaskCardProps) {
  const initials = assignee
    ? assignee.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "??";

  return (
    <Card
      className="hover-elevate cursor-grab active:cursor-grabbing"
      draggable
      onDragStart={onDragStart}
      data-testid={`card-task-${task.id}`}
    >
      <CardContent className="p-3">
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-medium leading-tight">{task.title}</h4>
            <Badge
              variant="outline"
              className={`text-xs shrink-0 ${priorityColors[task.priority]}`}
            >
              {task.priority}
            </Badge>
          </div>
          {task.description && (
            <p className="text-xs text-muted-foreground line-clamp-2">
              {task.description}
            </p>
          )}
          <div className="flex items-center justify-between gap-2 mt-1">
            <div className="flex items-center gap-2">
              {task.dueDate && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span>{task.dueDate}</span>
                </div>
              )}
              {task.priority === "high" && (
                <AlertCircle className="w-3 h-3 text-red-500" />
              )}
            </div>
            {assignee && (
              <Avatar className="w-6 h-6">
                <AvatarFallback className="text-xs bg-primary/10 text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
