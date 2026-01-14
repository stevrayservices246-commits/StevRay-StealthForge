import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  Zap,
  CreditCard,
  Database,
  Settings,
  Route,
  Store,
  Lock,
  Unlock,
  FlaskConical,
} from "lucide-react";
import logoImage from "@assets/PRIMARY_LOGO_1768329882280.png";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";

const adminNavItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Revenue Streams", url: "/revenue", icon: TrendingUp },
  { title: "A/B Testing", url: "/ab-testing", icon: FlaskConical },
  { title: "VA Management", url: "/va", icon: Users },
  { title: "Automation", url: "/automation", icon: Zap },
  { title: "Payments", url: "/payments", icon: CreditCard },
  { title: "Backups", url: "/backups", icon: Database },
];

const sharedNavItems = [
  { title: "Services", url: "/services", icon: Store },
  { title: "Step by Step Guide", url: "/journey", icon: Route },
];

const settingsItems = [
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { isAdmin, setIsAdmin } = useAuth();

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <img 
            src={logoImage} 
            alt="StevRay StealthForge" 
            className="w-8 h-8 rounded-md object-cover"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-sidebar-foreground">
              StevRay StealthForge
            </span>
            <span className="text-xs text-muted-foreground">
              {isAdmin ? "Admin Panel" : "Customer Portal"}
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-2">
              Admin Operations
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminNavItems.map((item) => {
                  const isActive = location === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        className={isActive ? "bg-sidebar-accent" : ""}
                      >
                        <Link href={item.url} data-testid={`link-nav-${item.title.toLowerCase().replace(/\s/g, "-")}`}>
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                          {item.title === "Automation" && (
                            <Badge variant="secondary" className="ml-auto text-xs">
                              24/7
                            </Badge>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-2">
            {isAdmin ? "Customer View" : "Browse"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sharedNavItems.map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className={isActive ? "bg-sidebar-accent" : ""}
                    >
                      <Link href={item.url} data-testid={`link-nav-${item.title.toLowerCase().replace(/\s/g, "-")}`}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-2">
              System
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {settingsItems.map((item) => {
                  const isActive = location === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        className={isActive ? "bg-sidebar-accent" : ""}
                      >
                        <Link href={item.url} data-testid={`link-nav-${item.title.toLowerCase()}`}>
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border space-y-3">
        <Button
          variant="outline"
          size="sm"
          className="w-full gap-2"
          onClick={() => setIsAdmin(!isAdmin)}
          data-testid="button-toggle-view"
        >
          {isAdmin ? (
            <>
              <Unlock className="w-4 h-4" />
              Switch to Customer View
            </>
          ) : (
            <>
              <Lock className="w-4 h-4" />
              Switch to Admin View
            </>
          )}
        </Button>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-muted-foreground">System Online</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
