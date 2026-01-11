import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { PaymentEventRow } from "@/components/payment-event-row";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  CreditCard,
  Wallet,
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import { SiPaypal, SiGooglepay } from "react-icons/si";
import type { PaymentAccount, PaymentEvent } from "@shared/schema";

const accountFormSchema = z.object({
  provider: z.string().min(1, "Provider is required"),
  accountEmail: z.string().email("Valid email required"),
  isActive: z.boolean(),
});

type AccountFormData = z.infer<typeof accountFormSchema>;

export default function Payments() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: accounts, isLoading: accountsLoading } = useQuery<PaymentAccount[]>({
    queryKey: ["/api/payment-accounts"],
  });

  const { data: events, isLoading: eventsLoading } = useQuery<PaymentEvent[]>({
    queryKey: ["/api/payment-events"],
  });

  const form = useForm<AccountFormData>({
    resolver: zodResolver(accountFormSchema),
    defaultValues: {
      provider: "paypal",
      accountEmail: "",
      isActive: true,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: AccountFormData) => {
      return apiRequest("POST", "/api/payment-accounts", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/payment-accounts"] });
      setIsDialogOpen(false);
      form.reset();
      toast({
        title: "Account added",
        description: "Payment account has been connected.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add payment account.",
        variant: "destructive",
      });
    },
  });

  const totalBalance =
    accounts?.reduce((sum, acc) => sum + acc.balance, 0) || 0;
  const totalIncome =
    events?.filter((e) => e.type === "payment").reduce((sum, e) => sum + e.amount, 0) ||
    0;
  const totalPayouts =
    events?.filter((e) => e.type === "payout").reduce((sum, e) => sum + e.amount, 0) ||
    0;

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case "paypal":
        return <SiPaypal className="w-5 h-5" />;
      case "google_wallet":
        return <SiGooglepay className="w-5 h-5" />;
      default:
        return <Wallet className="w-5 h-5" />;
    }
  };

  return (
    <div className="p-6 space-y-6" data-testid="page-payments">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
          <p className="text-muted-foreground mt-1">
            PayPal and Google Wallet integration
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-account">
              <Plus className="w-4 h-4 mr-2" />
              Add Account
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Connect Payment Account</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit((data) => createMutation.mutate(data))}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="provider"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Provider</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger data-testid="select-provider">
                            <SelectValue placeholder="Select provider" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="paypal">
                            <div className="flex items-center gap-2">
                              <SiPaypal className="w-4 h-4" />
                              PayPal
                            </div>
                          </SelectItem>
                          <SelectItem value="google_wallet">
                            <div className="flex items-center gap-2">
                              <SiGooglepay className="w-4 h-4" />
                              Google Wallet
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="accountEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Account Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="payments@example.com"
                          {...field}
                          data-testid="input-account-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="isActive"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Active</FormLabel>
                        <p className="text-sm text-muted-foreground">
                          Receive payments to this account
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-active"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={createMutation.isPending}
                  data-testid="button-submit-account"
                >
                  {createMutation.isPending ? "Connecting..." : "Connect Account"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md bg-primary/10 text-primary">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Balance</p>
                <p className="text-2xl font-bold font-mono">
                  ${totalBalance.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md bg-green-500/10 text-green-500">
                <ArrowDownLeft className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Income</p>
                <p className="text-2xl font-bold font-mono text-green-500">
                  +${totalIncome.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-md bg-blue-500/10 text-blue-500">
                <ArrowUpRight className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Payouts</p>
                <p className="text-2xl font-bold font-mono">
                  ${totalPayouts.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="accounts">
        <TabsList>
          <TabsTrigger value="accounts" data-testid="tab-accounts">
            <CreditCard className="w-4 h-4 mr-2" />
            Accounts
          </TabsTrigger>
          <TabsTrigger value="transactions" data-testid="tab-transactions">
            <DollarSign className="w-4 h-4 mr-2" />
            Transactions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="mt-6">
          {accountsLoading ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              {Array.from({ length: 2 }).map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <Skeleton className="w-12 h-12 rounded-md" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-32" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : accounts && accounts.length > 0 ? (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              {accounts.map((account) => (
                <Card
                  key={account.id}
                  className="hover-elevate"
                  data-testid={`card-account-${account.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-md bg-muted">
                          {getProviderIcon(account.provider)}
                        </div>
                        <div>
                          <p className="font-semibold capitalize">
                            {account.provider.replace("_", " ")}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {account.accountEmail}
                          </p>
                        </div>
                      </div>
                      <Badge variant={account.isActive ? "default" : "secondary"}>
                        {account.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">Balance</p>
                      <p className="text-xl font-bold font-mono">
                        ${account.balance.toLocaleString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <CreditCard className="w-16 h-16 mb-4 opacity-50" />
                <span className="text-xl font-medium mb-2">
                  No payment accounts
                </span>
                <span className="text-sm mb-4">
                  Connect PayPal or Google Wallet to receive payments
                </span>
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Account
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="transactions" className="mt-6">
          <Card data-testid="card-transactions">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {eventsLoading ? (
                <div className="divide-y divide-border">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4 p-4">
                      <Skeleton className="w-10 h-10 rounded-md" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                      <Skeleton className="h-6 w-16" />
                    </div>
                  ))}
                </div>
              ) : events && events.length > 0 ? (
                <div className="divide-y divide-border">
                  {events.map((event) => (
                    <PaymentEventRow key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                  <DollarSign className="w-16 h-16 mb-4 opacity-50" />
                  <span className="text-xl font-medium mb-2">
                    No transactions yet
                  </span>
                  <span className="text-sm">
                    Transactions will appear here when you receive payments
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
