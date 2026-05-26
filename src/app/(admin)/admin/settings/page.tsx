"use client";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { settingsTabs } from "@/mock-data/admin-data";

export default function AdminSettingsPage() {
  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Settings"
        subtitle="Admin preferences, display settings, feature visibility, and panel configuration."
      />

      <Tabs defaultValue={settingsTabs[0]}>
        <div className="overflow-x-auto pb-1">
          <TabsList className="min-w-max">
            {settingsTabs.map((tab) => (
              <TabsTrigger key={tab} value={tab}>{tab}</TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="Profile">
          <Card>
            <CardContent className="grid gap-4 p-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Admin Name</Label>
                <Input defaultValue="Problys Admin" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue="admin@problys.com" />
              </div>
              <div className="space-y-2">
                <Label>Password</Label>
                <Input type="password" defaultValue="********" />
              </div>
              <div className="space-y-2">
                <Label>Theme Preference</Label>
                <Select defaultValue="system">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="Panel Preferences">
          <Card>
            <CardContent className="grid gap-4 p-5 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Default Page Size</Label>
                <Select defaultValue="25">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Default Date Range</Label>
                <Select defaultValue="7d">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">24h</SelectItem>
                    <SelectItem value="7d">7d</SelectItem>
                    <SelectItem value="30d">30d</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Compact Table Mode</Label>
                <div className="flex h-10 items-center rounded-xl border border-border/70 bg-background/70 px-3.5">
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="Display Config">
          <Card>
            <CardContent className="grid gap-4 p-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Category Labels</Label>
                <Input defaultValue="Crypto, Macro, Sports, Politics" />
              </div>
              <div className="space-y-2">
                <Label>Badge Labels</Label>
                <Input defaultValue="Initiated, Submitted, Confirmed, Failed" />
              </div>
              <div className="space-y-2">
                <Label>Visible Columns</Label>
                <Input defaultValue="question, category, platform, status" />
              </div>
              <div className="space-y-2">
                <Label>Default Sort Orders</Label>
                <Input defaultValue="createdDate:desc" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="Feature Flags">
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/70 p-3.5">
                <p className="text-sm">Show experimental analysis section</p>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/70 p-3.5">
                <p className="text-sm">Show source debug metadata</p>
                <Switch />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/70 p-3.5">
                <p className="text-sm">Show beta news sentiment controls</p>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button>Save settings</Button>
      </div>
    </div>
  );
}
