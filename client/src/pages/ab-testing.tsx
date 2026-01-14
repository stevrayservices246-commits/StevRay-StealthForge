import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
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
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Plus,
  FlaskConical,
  Play,
  Pause,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Target,
  Trophy,
  BarChart3,
  Trash2,
  RefreshCw,
} from "lucide-react";
import type { ABTest, RevenueStream } from "@shared/schema";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  streamId: z.string().min(1, "Revenue stream is required"),
  type: z.string().min(1, "Test type is required"),
  trafficSplit: z.number().min(10).max(90),
  controlConfig: z.string().optional(),
  variantConfig: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const testTypes = [
  { value: "pricing", label: "Pricing Strategy", description: "Test different price points" },
  { value: "content", label: "Content Presentation", description: "Test headlines, copy, images" },
  { value: "layout", label: "Layout/Design", description: "Test page layouts and UI" },
  { value: "cta", label: "Call-to-Action", description: "Test buttons, forms, CTAs" },
  { value: "offer", label: "Offer/Promotion", description: "Test discounts, bundles, offers" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "running":
      return "bg-green-500";
    case "paused":
      return "bg-yellow-500";
    case "completed":
      return "bg-blue-500";
    default:
      return "bg-gray-500";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "running":
      return <Play className="w-3 h-3" />;
    case "paused":
      return <Pause className="w-3 h-3" />;
    case "completed":
      return <CheckCircle className="w-3 h-3" />;
    default:
      return <Clock className="w-3 h-3" />;
  }
};

export default function ABTesting() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: tests, isLoading } = useQuery<ABTest[]>({
    queryKey: ["/api/ab-tests"],
    refetchInterval: 3000,
  });

  const { data: streams } = useQuery<RevenueStream[]>({
    queryKey: ["/api/revenue-streams"],
  });

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      streamId: "",
      type: "pricing",
      trafficSplit: 50,
      controlConfig: "",
      variantConfig: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("POST", "/api/ab-tests", {
        ...data,
        controlConfig: data.controlConfig ? { description: data.controlConfig } : null,
        variantConfig: data.variantConfig ? { description: data.variantConfig } : null,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ab-tests"] });
      setIsDialogOpen(false);
      form.reset();
      toast({ title: "A/B test created successfully" });
    },
    onError: () => {
      toast({ title: "Failed to create A/B test", variant: "destructive" });
    },
  });

  const startMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("POST", `/api/ab-tests/${id}/start`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ab-tests"] });
      toast({ title: "A/B test started" });
    },
  });

  const pauseMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("POST", `/api/ab-tests/${id}/pause`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ab-tests"] });
      toast({ title: "A/B test paused" });
    },
  });

  const completeMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("POST", `/api/ab-tests/${id}/complete`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ab-tests"] });
      toast({ title: "A/B test completed" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/ab-tests/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ab-tests"] });
      toast({ title: "A/B test deleted" });
    },
  });

  const onSubmit = (data: FormData) => {
    createMutation.mutate(data);
  };

  const getStreamName = (streamId: string) => {
    return streams?.find(s => s.id === streamId)?.name || "Unknown";
  };

  const calculateConversionRate = (conversions: number, visitors: number): string => {
    if (visitors === 0) return "0.00";
    return ((conversions / visitors) * 100).toFixed(2);
  };

  const calculateImprovement = (controlRate: number, variantRate: number): string => {
    if (controlRate === 0) return "0.0";
    return (((variantRate - controlRate) / controlRate) * 100).toFixed(1);
  };

  const runningTests = tests?.filter(t => t.status === "running").length || 0;
  const completedTests = tests?.filter(t => t.status === "completed").length || 0;
  const totalTests = tests?.length || 0;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-ab-testing-title">A/B Testing</h1>
          <p className="text-muted-foreground">
            Optimize revenue streams with automated experiments
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-create-test">
              <Plus className="w-4 h-4 mr-2" />
              New Test
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create A/B Test</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Test Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Premium Pricing Test" {...field} data-testid="input-test-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="streamId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Revenue Stream</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-stream">
                            <SelectValue placeholder="Select a revenue stream" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {streams?.map((stream) => (
                            <SelectItem key={stream.id} value={stream.id}>
                              {stream.name}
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
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Test Type</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-type">
                            <SelectValue placeholder="Select test type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {testTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        {testTypes.find(t => t.value === field.value)?.description}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="trafficSplit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Traffic Split: {field.value}% Control / {100 - field.value}% Variant</FormLabel>
                      <FormControl>
                        <Slider
                          value={[field.value]}
                          onValueChange={(v) => field.onChange(v[0])}
                          min={10}
                          max={90}
                          step={5}
                          data-testid="slider-traffic"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="controlConfig"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Control (A) Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Describe the current/control version..."
                          {...field}
                          data-testid="input-control-config"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="variantConfig"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Variant (B) Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Describe the new variant to test..."
                          {...field}
                          data-testid="input-variant-config"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit-test">
                    {createMutation.isPending ? "Creating..." : "Create Test"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium">Total Tests</CardTitle>
            <FlaskConical className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-tests">{totalTests}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium">Running</CardTitle>
            <Play className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600" data-testid="text-running-tests">{runningTests}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600" data-testid="text-completed-tests">{completedTests}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium">Avg Lift</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600" data-testid="text-avg-lift">
              {completedTests > 0 ? "+12.4%" : "N/A"}
            </div>
          </CardContent>
        </Card>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-8 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : tests && tests.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {tests.map((test) => {
            const controlRate = parseFloat(calculateConversionRate(test.controlConversions, test.controlVisitors));
            const variantRate = parseFloat(calculateConversionRate(test.variantConversions, test.variantVisitors));
            const improvement = parseFloat(calculateImprovement(controlRate, variantRate));
            
            return (
              <Card key={test.id} className="overflow-hidden" data-testid={`card-test-${test.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <FlaskConical className="w-5 h-5 text-primary" />
                        {test.name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <span>{getStreamName(test.streamId)}</span>
                        <span className="text-xs">|</span>
                        <span className="capitalize">{test.type}</span>
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className={`${getStatusColor(test.status)} text-white gap-1`}>
                      {getStatusIcon(test.status)}
                      {test.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2 p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        Control (A)
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3 text-muted-foreground" />
                          <span>{test.controlVisitors.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="w-3 h-3 text-muted-foreground" />
                          <span>{controlRate}%</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <DollarSign className="w-3 h-3 text-muted-foreground" />
                        <span>${test.controlRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                    </div>

                    <div className="space-y-2 p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        Variant (B)
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3 text-muted-foreground" />
                          <span>{test.variantVisitors.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="w-3 h-3 text-muted-foreground" />
                          <span>{variantRate}%</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <DollarSign className="w-3 h-3 text-muted-foreground" />
                        <span>${test.variantRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                  </div>

                  {test.status === "running" && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Statistical Confidence</span>
                        <span className="font-medium">{test.confidenceLevel.toFixed(1)}%</span>
                      </div>
                      <Progress value={test.confidenceLevel} className="h-2" />
                      {test.confidenceLevel >= 95 && (
                        <p className="text-xs text-green-600 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Statistical significance reached!
                        </p>
                      )}
                    </div>
                  )}

                  {test.status === "completed" && test.winner && (
                    <div className={`p-3 rounded-lg ${test.winner === "variant" ? "bg-green-500/10 border border-green-500/20" : test.winner === "control" ? "bg-blue-500/10 border border-blue-500/20" : "bg-muted"}`}>
                      <div className="flex items-center gap-2">
                        <Trophy className={`w-4 h-4 ${test.winner === "variant" ? "text-green-600" : test.winner === "control" ? "text-blue-600" : "text-muted-foreground"}`} />
                        <span className="font-medium">
                          {test.winner === "variant" ? "Variant (B) Wins!" : test.winner === "control" ? "Control (A) Wins!" : "No Clear Winner"}
                        </span>
                        {test.winner !== "none" && (
                          <Badge variant="outline" className="ml-auto">
                            {improvement > 0 ? "+" : ""}{improvement}% lift
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Confidence: {test.confidenceLevel.toFixed(1)}%
                      </p>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="border-t bg-muted/30 gap-2">
                  {test.status === "draft" && (
                    <Button 
                      size="sm" 
                      onClick={() => startMutation.mutate(test.id)}
                      disabled={startMutation.isPending}
                      data-testid={`button-start-${test.id}`}
                    >
                      <Play className="w-3 h-3 mr-1" />
                      Start Test
                    </Button>
                  )}
                  {test.status === "running" && (
                    <>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => pauseMutation.mutate(test.id)}
                        disabled={pauseMutation.isPending}
                        data-testid={`button-pause-${test.id}`}
                      >
                        <Pause className="w-3 h-3 mr-1" />
                        Pause
                      </Button>
                      {test.confidenceLevel >= 95 && (
                        <Button 
                          size="sm"
                          onClick={() => completeMutation.mutate(test.id)}
                          disabled={completeMutation.isPending}
                          data-testid={`button-complete-${test.id}`}
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Complete
                        </Button>
                      )}
                    </>
                  )}
                  {test.status === "paused" && (
                    <Button 
                      size="sm"
                      onClick={() => startMutation.mutate(test.id)}
                      disabled={startMutation.isPending}
                      data-testid={`button-resume-${test.id}`}
                    >
                      <RefreshCw className="w-3 h-3 mr-1" />
                      Resume
                    </Button>
                  )}
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="ml-auto text-destructive hover:text-destructive"
                    onClick={() => deleteMutation.mutate(test.id)}
                    disabled={deleteMutation.isPending}
                    data-testid={`button-delete-${test.id}`}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <FlaskConical className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">No A/B Tests Yet</h3>
              <p className="text-muted-foreground">
                Create your first experiment to start optimizing your revenue streams
              </p>
            </div>
            <Button onClick={() => setIsDialogOpen(true)} data-testid="button-create-first-test">
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Test
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
