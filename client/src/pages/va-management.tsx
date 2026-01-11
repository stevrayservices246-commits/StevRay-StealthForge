import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { VAProfileCard } from "@/components/va-profile-card";
import { TaskCard } from "@/components/task-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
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
import { Textarea } from "@/components/ui/textarea";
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
  Users,
  ListTodo,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import type { VAProfile, VATask } from "@shared/schema";

const vaFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.string().min(1, "Role is required"),
  hourlyRate: z.number().min(0),
});

const taskFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  priority: z.string(),
  assigneeId: z.string().optional(),
  dueDate: z.string().optional(),
});

type VAFormData = z.infer<typeof vaFormSchema>;
type TaskFormData = z.infer<typeof taskFormSchema>;

const taskColumns = [
  { id: "pending", title: "To Do", icon: <Clock className="w-4 h-4" /> },
  { id: "in_progress", title: "In Progress", icon: <ListTodo className="w-4 h-4" /> },
  { id: "completed", title: "Completed", icon: <CheckCircle className="w-4 h-4" /> },
  { id: "cancelled", title: "Cancelled", icon: <XCircle className="w-4 h-4" /> },
];

export default function VAManagement() {
  const [isVADialogOpen, setIsVADialogOpen] = useState(false);
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: profiles, isLoading: profilesLoading } = useQuery<VAProfile[]>({
    queryKey: ["/api/va-profiles"],
  });

  const { data: tasks, isLoading: tasksLoading } = useQuery<VATask[]>({
    queryKey: ["/api/va-tasks"],
  });

  const vaForm = useForm<VAFormData>({
    resolver: zodResolver(vaFormSchema),
    defaultValues: {
      name: "",
      role: "",
      hourlyRate: 15,
    },
  });

  const taskForm = useForm<TaskFormData>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "medium",
      assigneeId: "",
      dueDate: "",
    },
  });

  const createVAMutation = useMutation({
    mutationFn: async (data: VAFormData) => {
      return apiRequest("POST", "/api/va-profiles", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/va-profiles"] });
      setIsVADialogOpen(false);
      vaForm.reset();
      toast({
        title: "VA Added",
        description: "Virtual assistant has been added to your team.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add virtual assistant.",
        variant: "destructive",
      });
    },
  });

  const createTaskMutation = useMutation({
    mutationFn: async (data: TaskFormData) => {
      return apiRequest("POST", "/api/va-tasks", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/va-tasks"] });
      setIsTaskDialogOpen(false);
      taskForm.reset();
      toast({
        title: "Task Created",
        description: "New task has been added to the board.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create task.",
        variant: "destructive",
      });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return apiRequest("PATCH", `/api/va-tasks/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/va-tasks"] });
    },
  });

  const getProfileById = (id: string) => profiles?.find((p) => p.id === id);

  const getTasksByStatus = (status: string) =>
    tasks?.filter((t) => t.status === status) || [];

  return (
    <div className="p-6 space-y-6" data-testid="page-va-management">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">VA Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage your virtual assistant team and tasks
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isVADialogOpen} onOpenChange={setIsVADialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" data-testid="button-add-va">
                <Users className="w-4 h-4 mr-2" />
                Add VA
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Virtual Assistant</DialogTitle>
              </DialogHeader>
              <Form {...vaForm}>
                <form
                  onSubmit={vaForm.handleSubmit((data) =>
                    createVAMutation.mutate(data)
                  )}
                  className="space-y-4"
                >
                  <FormField
                    control={vaForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="John Doe"
                            {...field}
                            data-testid="input-va-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={vaForm.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Content Writer"
                            {...field}
                            data-testid="input-va-role"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={vaForm.control}
                    name="hourlyRate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Hourly Rate ($)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={0}
                            {...field}
                            onChange={(e) =>
                              field.onChange(Number(e.target.value))
                            }
                            data-testid="input-va-rate"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={createVAMutation.isPending}
                    data-testid="button-submit-va"
                  >
                    {createVAMutation.isPending ? "Adding..." : "Add VA"}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          <Dialog open={isTaskDialogOpen} onOpenChange={setIsTaskDialogOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-task">
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Task</DialogTitle>
              </DialogHeader>
              <Form {...taskForm}>
                <form
                  onSubmit={taskForm.handleSubmit((data) =>
                    createTaskMutation.mutate(data)
                  )}
                  className="space-y-4"
                >
                  <FormField
                    control={taskForm.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Write blog post"
                            {...field}
                            data-testid="input-task-title"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={taskForm.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Task details..."
                            {...field}
                            data-testid="input-task-description"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={taskForm.control}
                      name="priority"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Priority</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-priority">
                                <SelectValue placeholder="Priority" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={taskForm.control}
                      name="assigneeId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Assignee</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-assignee">
                                <SelectValue placeholder="Select VA" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="">Unassigned</SelectItem>
                              {profiles?.map((profile) => (
                                <SelectItem key={profile.id} value={profile.id}>
                                  {profile.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={taskForm.control}
                    name="dueDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Due Date</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            {...field}
                            data-testid="input-due-date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={createTaskMutation.isPending}
                    data-testid="button-submit-task"
                  >
                    {createTaskMutation.isPending ? "Creating..." : "Create Task"}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="team">
        <TabsList>
          <TabsTrigger value="team" data-testid="tab-team">
            <Users className="w-4 h-4 mr-2" />
            Team
          </TabsTrigger>
          <TabsTrigger value="tasks" data-testid="tab-tasks">
            <ListTodo className="w-4 h-4 mr-2" />
            Task Board
          </TabsTrigger>
        </TabsList>

        <TabsContent value="team" className="mt-6">
          {profilesLoading ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Skeleton className="w-12 h-12 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-20" />
                        <Skeleton className="h-3 w-32" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : profiles && profiles.length > 0 ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {profiles.map((profile) => (
                <VAProfileCard key={profile.id} profile={profile} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <Users className="w-16 h-16 mb-4 opacity-50" />
                <span className="text-xl font-medium mb-2">No team members</span>
                <span className="text-sm mb-4">
                  Add virtual assistants to manage your operations
                </span>
                <Button onClick={() => setIsVADialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add VA
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="tasks" className="mt-6">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {taskColumns.map((column) => (
              <Card key={column.id} className="min-h-[400px]">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {column.icon}
                      <CardTitle className="text-sm font-medium">
                        {column.title}
                      </CardTitle>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">
                      {getTasksByStatus(column.id).length}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="p-2">
                  <ScrollArea className="h-[320px]">
                    <div className="space-y-2 p-1">
                      {tasksLoading ? (
                        Array.from({ length: 2 }).map((_, i) => (
                          <Card key={i}>
                            <CardContent className="p-3 space-y-2">
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-3 w-3/4" />
                            </CardContent>
                          </Card>
                        ))
                      ) : (
                        getTasksByStatus(column.id).map((task) => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            assignee={
                              task.assigneeId
                                ? getProfileById(task.assigneeId)
                                : undefined
                            }
                          />
                        ))
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
