import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  FileText,
  Code,
  Link2,
  Package,
  ShoppingCart,
  MoreVertical,
  Play,
  Pause,
  Settings,
  TrendingUp,
  Scale,
} from "lucide-react";
import type { RevenueStream } from "@shared/schema";

const streamIcons: Record<string, React.ReactNode> = {
  content_sites: <FileText className="w-5 h-5" />,
  micro_saas: <Code className="w-5 h-5" />,
  affiliate_marketing: <Link2 className="w-5 h-5" />,
  digital_assets: <Package className="w-5 h-5" />,
  ecommerce: <ShoppingCart className="w-5 h-5" />,
  licensing: <Scale className="w-5 h-5" />,
  lead_generation: <TrendingUp className="w-5 h-5" />,
  arbitrage: <ShoppingCart className="w-5 h-5" />,
  data_api: <Code className="w-5 h-5" />,
};

const streamLabels: Record<string, string> = {
  content_sites: "Content Sites",
  micro_saas: "Micro-SaaS",
  affiliate_marketing: "Affiliate Marketing",
  digital_assets: "Digital Assets",
  ecommerce: "E-Commerce",
  licensing: "Licensing",
  lead_generation: "Lead Generation",
  arbitrage: "Wholesale Arbitrage",
  data_api: "Data & API",
};

interface RevenueStreamCardProps {
  stream: RevenueStream;
  onToggle?: (id: string) => void;
  onConfigure?: (id: string) => void;
}

export function RevenueStreamCard({
  stream,
  onToggle,
  onConfigure,
}: RevenueStreamCardProps) {
  const isActive = stream.status === "active";
  const automationOn = stream.automationEnabled;

  return (
    <Card className="hover-elevate" data-testid={`card-stream-${stream.id}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-md ${
              isActive
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {streamIcons[stream.type] || <Package className="w-5 h-5" />}
          </div>
          <div className="flex flex-col">
            <CardTitle className="text-base font-semibold">
              {stream.name}
            </CardTitle>
            <span className="text-xs text-muted-foreground">
              {streamLabels[stream.type] || stream.type}
            </span>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              data-testid={`button-stream-menu-${stream.id}`}
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onToggle?.(stream.id)}>
              {automationOn ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause Automation
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Automation
                </>
              )}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onConfigure?.(stream.id)}>
              <Settings className="w-4 h-4 mr-2" />
              Configure
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-muted-foreground">Monthly Revenue</span>
            <span className="text-2xl font-bold font-mono">
              ${stream.monthlyRevenue.toLocaleString()}
            </span>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge
              variant={isActive ? "default" : "secondary"}
              className="text-xs"
            >
              {isActive ? "Active" : "Paused"}
            </Badge>
            {automationOn && (
              <div className="flex items-center gap-1 text-xs text-green-500">
                <TrendingUp className="w-3 h-3" />
                <span>Auto</span>
              </div>
            )}
          </div>
        </div>
        <div className="mt-4 h-16 bg-gradient-to-r from-primary/5 to-primary/20 rounded-md flex items-end px-1 gap-0.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 bg-primary/40 rounded-t-sm"
              style={{
                height: `${Math.random() * 80 + 20}%`,
              }}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
