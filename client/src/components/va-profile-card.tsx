import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Clock, CheckCircle } from "lucide-react";
import type { VAProfile } from "@shared/schema";

interface VAProfileCardProps {
  profile: VAProfile;
  onClick?: () => void;
}

export function VAProfileCard({ profile, onClick }: VAProfileCardProps) {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const statusColors: Record<string, string> = {
    active: "bg-green-500",
    away: "bg-yellow-500",
    offline: "bg-gray-400",
  };

  return (
    <Card
      className="hover-elevate cursor-pointer"
      onClick={onClick}
      data-testid={`card-va-${profile.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="relative">
            <Avatar className="w-12 h-12">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div
              className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${
                statusColors[profile.status] || "bg-gray-400"
              }`}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold truncate">{profile.name}</h4>
              <Badge variant="secondary" className="text-xs shrink-0">
                ${profile.hourlyRate}/hr
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">{profile.role}</p>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="w-3 h-3 text-yellow-500" />
                <span className="font-medium">{profile.rating.toFixed(1)}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>{profile.hoursWorked}h</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <CheckCircle className="w-3 h-3 text-green-500" />
                <span>{profile.tasksCompleted} tasks</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
