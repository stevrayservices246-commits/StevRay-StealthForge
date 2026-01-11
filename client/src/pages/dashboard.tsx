import { useQuery } from "@tanstack/react-query";
import { KPICard } from "@/components/kpi-card";
import { RevenueStreamCard } from "@/components/revenue-stream-card";
import { ActivityFeed } from "@/components/activity-feed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DollarSign,
  TrendingUp,
  Zap,
  Users,
  LineChart,
} from "lucide-react";
import type { DashboardStats, RevenueStream } from "@shared/schema";

function KPISkeleton() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-12 w-12 rounded-md" />
        </div>
      </CardContent>
    </Card>
  );
}

function StreamSkeleton() {
  return (
    <Card>
      <CardContent className="p-6">
        <Skeleton className="h-6 w-32 mb-4" />
        <Skeleton className="h-8 w-24 mb-2" />
        <Skeleton className="h-16 w-full rounded-md" />
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: streams, isLoading: streamsLoading } = useQuery<RevenueStream[]>({
    queryKey: ["/api/revenue-streams"],
  });

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}K`;
    }
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="p-6 space-y-6" data-testid="page-dashboard">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Your automated business at a glance
          </p>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {statsLoading ? (
          <>
            <KPISkeleton />
            <KPISkeleton />
            <KPISkeleton />
            <KPISkeleton />
          </>
        ) : stats ? (
          <>
            <KPICard
              title="Total Revenue"
              value={formatCurrency(stats.kpis.totalRevenue)}
              change={stats.kpis.revenueChange}
              icon={<DollarSign className="w-5 h-5" />}
              testId="kpi-total-revenue"
            />
            <KPICard
              title="Active Streams"
              value={stats.kpis.activeStreams.toString()}
              change={stats.kpis.streamsChange}
              icon={<TrendingUp className="w-5 h-5" />}
              testId="kpi-active-streams"
            />
            <KPICard
              title="Automation Uptime"
              value={`${stats.kpis.automationUptime}%`}
              change={stats.kpis.uptimeChange}
              icon={<Zap className="w-5 h-5" />}
              testId="kpi-automation-uptime"
            />
            <KPICard
              title="VA Performance"
              value={`${stats.kpis.vaPerformance}%`}
              change={stats.kpis.performanceChange}
              icon={<Users className="w-5 h-5" />}
              testId="kpi-va-performance"
            />
          </>
        ) : null}
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card data-testid="card-revenue-chart">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <LineChart className="w-4 h-4 text-muted-foreground" />
                <CardTitle className="text-base">Revenue Trend</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-end gap-1 px-2">
                {(stats?.revenueHistory || Array.from({ length: 30 })).map(
                  (item, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-primary/30 rounded-t-sm hover:bg-primary/50 transition-colors"
                      style={{
                        height: `${
                          typeof item === "object"
                            ? (item.revenue / 100000) * 100
                            : Math.random() * 80 + 20
                        }%`,
                      }}
                    />
                  )
                )}
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-2 px-2">
                <span>30 days ago</span>
                <span>Today</span>
              </div>
            </CardContent>
          </Card>

          <div>
            <h2 className="text-xl font-semibold mb-4">Revenue Streams</h2>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              {streamsLoading ? (
                <>
                  <StreamSkeleton />
                  <StreamSkeleton />
                  <StreamSkeleton />
                  <StreamSkeleton />
                </>
              ) : streams && streams.length > 0 ? (
                streams.slice(0, 4).map((stream) => (
                  <RevenueStreamCard key={stream.id} stream={stream} />
                ))
              ) : (
                <Card className="col-span-2">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <TrendingUp className="w-12 h-12 mb-4 opacity-50" />
                    <span className="text-lg font-medium">No revenue streams yet</span>
                    <span className="text-sm">
                      Add your first stream to start tracking
                    </span>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>

        <div>
          <ActivityFeed activities={stats?.recentActivity || []} />
        </div>
      </div>
    </div>
  );
}
