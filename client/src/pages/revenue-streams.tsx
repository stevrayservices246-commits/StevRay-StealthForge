import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { RevenueStreamCard } from "@/components/revenue-stream-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  FileText,
  Code,
  Link2,
  Package,
  ShoppingCart,
  TrendingUp,
  Scale,
} from "lucide-react";
import type { RevenueStream, RevenueStreamType } from "@shared/schema";

const streamTypes: { value: RevenueStreamType; label: string; icon: React.ReactNode }[] = [
  { value: "content_sites", label: "Content Sites", icon: <FileText className="w-4 h-4" /> },
  { value: "micro_saas", label: "Micro-SaaS", icon: <Code className="w-4 h-4" /> },
  { value: "affiliate_marketing", label: "Affiliate Marketing", icon: <Link2 className="w-4 h-4" /> },
  { value: "digital_assets", label: "Digital Assets", icon: <Package className="w-4 h-4" /> },
  { value: "ecommerce", label: "E-Commerce", icon: <ShoppingCart className="w-4 h-4" /> },
  { value: "licensing", label: "Licensing", icon: <Scale className="w-4 h-4" /> },
  { value: "lead_generation", label: "Lead Generation", icon: <TrendingUp className="w-4 h-4" /> },
  { value: "arbitrage", label: "Wholesale Arbitrage", icon: <ShoppingCart className="w-4 h-4" /> },
  { value: "data_api", label: "Data & API", icon: <Code className="w-4 h-4" /> },
];

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.string().min(1, "Type is required"),
  monthlyRevenue: z.number().min(0),
  automationEnabled: z.boolean(),
});

type FormData = z.infer<typeof formSchema>;

export default function RevenueStreams() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const { toast } = useToast();

  const { data: streams, isLoading } = useQuery<RevenueStream[]>({
    queryKey: ["/api/revenue-streams"],
  });

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type: "content_sites",
      monthlyRevenue: 0,
      automationEnabled: true,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("POST", "/api/revenue-streams", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/revenue-streams"] });
      setIsDialogOpen(false);
      form.reset();
      toast({
        title: "Stream created",
        description: "Your new revenue stream has been added.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create revenue stream.",
        variant: "destructive",
      });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("PATCH", `/api/revenue-streams/${id}/toggle`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/revenue-streams"] });
    },
  });

  const filteredStreams = streams?.filter((stream) => {
    if (activeTab === "all") return true;
    return stream.type === activeTab;
  });

  const onSubmit = (data: FormData) => {
    createMutation.mutate(data);
  };

  return (
    <div className="p-6 space-y-6" data-testid="page-revenue-streams">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Revenue Streams</h1>
          <p className="text-muted-foreground mt-1">
            Manage your 5 automated income sources
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-stream">
              <Plus className="w-4 h-4 mr-2" />
              Add Stream
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Revenue Stream</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="My Content Site"
                          {...field}
                          data-testid="input-stream-name"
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
                          <SelectTrigger data-testid="select-stream-type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {streamTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              <div className="flex items-center gap-2">
                                {type.icon}
                                {type.label}
                              </div>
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
                  name="monthlyRevenue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Monthly Revenue ($)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={0}
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                          data-testid="input-stream-revenue"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="automationEnabled"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Automation</FormLabel>
                        <p className="text-sm text-muted-foreground">
                          Enable 24/7 automated operation
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-automation"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={createMutation.isPending}
                  data-testid="button-submit-stream"
                >
                  {createMutation.isPending ? "Creating..." : "Create Stream"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex-wrap h-auto gap-1">
          <TabsTrigger value="all" data-testid="tab-all">
            All
          </TabsTrigger>
          {streamTypes.map((type) => (
            <TabsTrigger
              key={type.value}
              value={type.value}
              className="gap-1"
              data-testid={`tab-${type.value}`}
            >
              {type.icon}
              <span className="hidden sm:inline">{type.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {isLoading ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <Skeleton className="h-6 w-32 mb-4" />
                    <Skeleton className="h-8 w-24 mb-2" />
                    <Skeleton className="h-16 w-full rounded-md" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredStreams && filteredStreams.length > 0 ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredStreams.map((stream) => (
                <RevenueStreamCard
                  key={stream.id}
                  stream={stream}
                  onToggle={(id) => toggleMutation.mutate(id)}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <TrendingUp className="w-16 h-16 mb-4 opacity-50" />
                <span className="text-xl font-medium mb-2">
                  No {activeTab === "all" ? "" : activeTab.replace("_", " ")} streams
                </span>
                <span className="text-sm mb-4">
                  Create your first revenue stream to get started
                </span>
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Stream
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
