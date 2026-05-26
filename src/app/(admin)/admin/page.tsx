"use client";

import { AlertTriangle, Bolt } from "lucide-react";
import { AdminMetricGrid } from "@/components/admin/admin-metric-grid";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { RecentActivityTable } from "@/components/admin/tables/recent-activity-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { attentionQueue, overviewMetrics, quickActions, recentActivityRows } from "@/mock-data/admin-data";

export default function AdminOverviewPage() {
  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Overview"
        subtitle="Operational metrics, attention items, latest activity, and quick actions."
      />

      <AdminMetricGrid metrics={overviewMetrics} valueSizeClassName="text-2xl sm:text-[30px]" />

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <AlertTriangle className="h-4 w-4" /> Attention Queue
            </CardTitle>
          </CardHeader>
          <CardContent className="min-w-0 space-y-3">
            {attentionQueue.map((entry) => (
              <div key={entry.item} className="flex min-w-0 flex-col gap-2 rounded-xl border border-border/70 bg-background/70 p-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="break-words text-sm">{entry.item}</p>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <StatusBadge status={entry.status} />
                  <span className="text-sm font-semibold">{entry.count}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="min-w-0 lg:col-span-2">
          <RecentActivityTable rows={recentActivityRows} />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Bolt className="h-4 w-4" /> Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <Button key={action} variant="outline" className="justify-start">
              {action}
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
