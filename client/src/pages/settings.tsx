import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Settings,
  Shield,
  Bell,
  Database,
  Cloud,
  Key,
  Eye,
  EyeOff,
  Save,
} from "lucide-react";

export default function SettingsPage() {
  const { toast } = useToast();
  const [showApiKey, setShowApiKey] = useState(false);

  const [settings, setSettings] = useState({
    sheetsApiEnabled: true,
    sheetsSpreadsheetId: "",
    autoBackup: true,
    backupFrequency: "daily",
    emailNotifications: false,
    privacyMode: true,
    anonymousTracking: true,
  });

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your configuration has been updated.",
    });
  };

  return (
    <div className="p-6 space-y-6" data-testid="page-settings">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Configure your automated business platform
          </p>
        </div>
        <Button onClick={handleSave} data-testid="button-save-settings">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card data-testid="card-privacy-settings">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Privacy & Security</CardTitle>
            </div>
            <CardDescription>
              Maintain complete anonymity for your faceless business
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Privacy Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Hide all personal identifiers in the system
                </p>
              </div>
              <Switch
                checked={settings.privacyMode}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, privacyMode: checked })
                }
                data-testid="switch-privacy-mode"
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Anonymous Tracking</Label>
                <p className="text-sm text-muted-foreground">
                  Use anonymized analytics and metrics
                </p>
              </div>
              <Switch
                checked={settings.anonymousTracking}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, anonymousTracking: checked })
                }
                data-testid="switch-anonymous-tracking"
              />
            </div>
            <Separator />
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium">Privacy Status</span>
                <Badge variant="secondary" className="ml-auto">
                  Secure
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Your business operates with complete anonymity. No personal
                information is exposed.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-google-sheets">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Google Sheets Integration</CardTitle>
            </div>
            <CardDescription>
              Connect Google Sheets for automated tracking and reporting
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Enable Sheets API</Label>
                <p className="text-sm text-muted-foreground">
                  Sync data automatically to Google Sheets
                </p>
              </div>
              <Switch
                checked={settings.sheetsApiEnabled}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, sheetsApiEnabled: checked })
                }
                data-testid="switch-sheets-api"
              />
            </div>
            <Separator />
            <div className="space-y-2">
              <Label htmlFor="spreadsheet-id">Spreadsheet ID</Label>
              <div className="flex gap-2">
                <Input
                  id="spreadsheet-id"
                  type={showApiKey ? "text" : "password"}
                  placeholder="Enter your Google Sheets ID"
                  value={settings.sheetsSpreadsheetId}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      sheetsSpreadsheetId: e.target.value,
                    })
                  }
                  data-testid="input-spreadsheet-id"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setShowApiKey(!showApiKey)}
                  data-testid="button-toggle-visibility"
                >
                  {showApiKey ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Found in your Google Sheets URL after /d/
              </p>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-backup-settings">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Cloud className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Backup Configuration</CardTitle>
            </div>
            <CardDescription>
              Configure automatic backups for your data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Auto Backup</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically backup data on schedule
                </p>
              </div>
              <Switch
                checked={settings.autoBackup}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, autoBackup: checked })
                }
                data-testid="switch-auto-backup"
              />
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg border text-center">
                <p className="text-2xl font-bold font-mono">24</p>
                <p className="text-xs text-muted-foreground">Total Backups</p>
              </div>
              <div className="p-4 rounded-lg border text-center">
                <p className="text-2xl font-bold font-mono">2.4GB</p>
                <p className="text-xs text-muted-foreground">Storage Used</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-notification-settings">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Notifications</CardTitle>
            </div>
            <CardDescription>
              Configure how you receive alerts and updates
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive critical alerts via email
                </p>
              </div>
              <Switch
                checked={settings.emailNotifications}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, emailNotifications: checked })
                }
                data-testid="switch-email-notifications"
              />
            </div>
            <Separator />
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span>Revenue milestones</span>
                <Badge variant="outline">Enabled</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>System errors</span>
                <Badge variant="outline">Enabled</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>VA task completion</span>
                <Badge variant="secondary">Disabled</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Backup status</span>
                <Badge variant="outline">Enabled</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
