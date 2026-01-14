import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthProvider } from "@/lib/auth-context";
import Dashboard from "@/pages/dashboard";
import RevenueStreams from "@/pages/revenue-streams";
import VAManagement from "@/pages/va-management";
import Automation from "@/pages/automation";
import Payments from "@/pages/payments";
import Backups from "@/pages/backups";
import Settings from "@/pages/settings";
import CustomerJourney from "@/pages/customer-journey";
import Services from "@/pages/services";
import ABTesting from "@/pages/ab-testing";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/revenue" component={RevenueStreams} />
      <Route path="/va" component={VAManagement} />
      <Route path="/automation" component={Automation} />
      <Route path="/payments" component={Payments} />
      <Route path="/backups" component={Backups} />
      <Route path="/settings" component={Settings} />
      <Route path="/journey" component={CustomerJourney} />
      <Route path="/services" component={Services} />
      <Route path="/ab-testing" component={ABTesting} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar />
              <div className="flex flex-col flex-1 overflow-hidden">
                <header className="flex items-center justify-between gap-2 p-3 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                  <ThemeToggle />
                </header>
                <main className="flex-1 overflow-auto">
                  <Router />
                </main>
              </div>
            </div>
          </SidebarProvider>
        </AuthProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
