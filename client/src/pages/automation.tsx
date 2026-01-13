import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { AutomationRow } from "@/components/automation-row";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Plus,
  Zap,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  Activity,
} from "lucide-react";
import type { AutomationTask } from "@shared/schema";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.string().min(1, "Type is required"),
  schedule: z.string().min(1, "Schedule is required"),
  isEnabled: z.boolean(),
});

type FormData = z.infer<typeof formSchema>;

// Bot categories for organizing automation tasks
const botCategories = {
  core: { label: "Core Bots", color: "bg-blue-500" },
  acquisition: { label: "Acquisition Bots", color: "bg-green-500" },
  operations: { label: "Operations Bots", color: "bg-yellow-500" },
  monetization: { label: "Monetization Bots", color: "bg-purple-500" },
  intelligence: { label: "Intelligence Bots", color: "bg-red-500" },
};

const taskTypes = [
  // Core Bots
  { value: "content_publishing", label: "Content Publishing", category: "core" },
  { value: "affiliate_check", label: "Affiliate Link Check", category: "core" },
  { value: "inventory_sync", label: "Inventory Sync", category: "core" },
  { value: "sheets_sync", label: "Google Sheets Sync", category: "core" },
  { value: "report_generation", label: "Report Generation", category: "core" },
  // Acquisition Bots
  { value: "content_syndication", label: "Content Syndication", category: "acquisition" },
  { value: "ads_optimizer", label: "Ads Optimizer", category: "acquisition" },
  { value: "supplier_crawler", label: "Supplier Crawler", category: "acquisition" },
  { value: "data_harvester", label: "Data Harvester", category: "acquisition" },
  // Operations Bots
  { value: "product_ingestion", label: "Product Ingestion", category: "operations" },
  { value: "lead_scoring", label: "Lead Scoring", category: "operations" },
  { value: "contract_management", label: "Contract Manager", category: "operations" },
  { value: "compliance_checker", label: "Compliance Checker", category: "operations" },
  // Monetization Bots
  { value: "pricing_optimizer", label: "Pricing Optimizer", category: "monetization" },
  { value: "payment_reconciliation", label: "Payment Reconciliation", category: "monetization" },
  { value: "affiliate_payout", label: "Affiliate Payout", category: "monetization" },
  { value: "subscription_renewal", label: "Subscription Renewal", category: "monetization" },
  // Intelligence Bots
  { value: "anomaly_detection", label: "Anomaly Detection", category: "intelligence" },
  { value: "churn_predictor", label: "Churn Predictor", category: "intelligence" },
  { value: "capacity_planner", label: "Capacity Planner", category: "intelligence" },
];

// Helper to get category for a task type
const getTaskCategory = (type: string) => {
  const task = taskTypes.find(t => t.value === type);
  return task?.category || "core";
};

const schedules = [
  { value: "*/5 * * * *", label: "Every 5 minutes" },
  { value: "*/15 * * * *", label: "Every 15 minutes" },
  { value: "0 * * * *", label: "Every hour" },
  { value: "0 */6 * * *", label: "Every 6 hours" },
  { value: "0 0 * * *", label: "Daily at midnight" },
  { value: "0 0 * * 0", label: "Weekly on Sunday" },
];

export default function Automation() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: tasks, isLoading } = useQuery<AutomationTask[]>({
    queryKey: ["/api/automation-tasks"],
  });

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type: "content_publishing",
      schedule: "0 * * * *",
      isEnabled: true,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("POST", "/api/automation-tasks", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/automation-tasks"] });
      setIsDialogOpen(false);
      form.reset();
      toast({
        title: "Task created",
        description: "Automation task has been scheduled.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create automation task.",
        variant: "destructive",
      });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: async ({ id, enabled }: { id: string; enabled: boolean }) => {
      return apiRequest("PATCH", `/api/automation-tasks/${id}`, {
        isEnabled: enabled,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/automation-tasks"] });
    },
  });

  const runMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("POST", `/api/automation-tasks/${id}/run`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/automation-tasks"] });
      toast({
        title: "Task started",
        description: "Automation task is now running.",
      });
    },
  });

  const stats = {
    total: tasks?.length || 0,
    running: tasks?.filter((t) => t.status === "running").length || 0,
    completed: tasks?.filter((t) => t.status === "completed").length || 0,
    failed: tasks?.filter((t) => t.status === "failed").length || 0,
    enabled: tasks?.filter((t) => t.isEnabled).length || 0,
  };

  return (
    <div className="p-6 space-y-6" data-testid="page-automation">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Automation</h1>
          <p className="text-muted-foreground mt-1">
            24/7 automated operations for your business
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-automation">
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Automation Task</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit((data) => createMutation.mutate(data))}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Daily content sync"
                          {...field}
                          data-testid="input-automation-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger data-testid="select-automation-type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {taskTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="schedule"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Schedule</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger data-testid="select-schedule">
                            <SelectValue placeholder="Select schedule" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {schedules.map((schedule) => (
                            <SelectItem key={schedule.value} value={schedule.value}>
                              {schedule.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="isEnabled"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Enable Task</FormLabel>
                        <p className="text-sm text-muted-foreground">
                          Task will run automatically on schedule
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-enabled"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={createMutation.isPending}
                  data-testid="button-submit-automation"
                >
                  {createMutation.isPending ? "Creating..." : "Create Task"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Tasks</p>
                <p className="text-2xl font-bold font-mono">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-blue-500/10 text-blue-500">
                <Loader2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Running</p>
                <p className="text-2xl font-bold font-mono">{stats.running}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-green-500/10 text-green-500">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold font-mono">{stats.completed}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-red-500/10 text-red-500">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Failed</p>
                <p className="text-2xl font-bold font-mono">{stats.failed}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bot Categories Overview */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-5">
        {Object.entries(botCategories).map(([key, cat]) => {
          const count = tasks?.filter(t => getTaskCategory(t.type) === key).length || 0;
          const running = tasks?.filter(t => getTaskCategory(t.type) === key && t.status === "running").length || 0;
          return (
            <Card key={key} className="hover-elevate">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${cat.color}`} />
                  <span className="text-sm font-medium">{cat.label}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-mono">{count}</span>
                  {running > 0 && (
                    <Badge variant="secondary" className="text-xs">
                      {running} running
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card data-testid="card-automation-list">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-muted-foreground" />
              <CardTitle className="text-base">All Automation Bots</CardTitle>
            </div>
            <Badge variant="secondary" className="font-mono">
              {stats.enabled} enabled
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="divide-y divide-border">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 p-4">
                  <Skeleton className="w-6 h-6 rounded" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                  <Skeleton className="h-6 w-16" />
                </div>
              ))}
            </div>
          ) : tasks && tasks.length > 0 ? (
            <div className="divide-y divide-border">
              {Object.entries(botCategories).map(([categoryKey, cat]) => {
                const categoryTasks = tasks.filter(t => getTaskCategory(t.type) === categoryKey);
                if (categoryTasks.length === 0) return null;
                return (
                  <div key={categoryKey}>
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted/50">
                      <div className={`w-2 h-2 rounded-full ${cat.color}`} />
                      <span className="text-sm font-semibold">{cat.label}</span>
                      <Badge variant="outline" className="text-xs ml-auto">
                        {categoryTasks.length}
                      </Badge>
                    </div>
                    {categoryTasks.map((task) => (
                      <AutomationRow
                        key={task.id}
                        task={task}
                        onToggle={(id, enabled) =>
                          toggleMutation.mutate({ id, enabled })
                        }
                        onRun={(id) => runMutation.mutate(id)}
                      />
                    ))}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Zap className="w-16 h-16 mb-4 opacity-50" />
              <span className="text-xl font-medium mb-2">No automation tasks</span>
              <span className="text-sm mb-4">
                Create tasks to automate your operations 24/7
              </span>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
