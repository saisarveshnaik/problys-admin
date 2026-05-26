"use client";

import { RefreshCw } from "lucide-react";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { systemEvents, freshnessRows, systemHealthCards } from "@/mock-data/admin-data";
import type { FreshnessRecord, SystemEventRecord } from "@/types/entities";

export default function AdminSystemPage() {
  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="System"
        subtitle="Frontend health, data freshness, system events, and admin operations."
      />

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        {systemHealthCards.map((card) => (
          <Card key={card.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">{card.label}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-lg font-semibold">{card.value}</p>
              <StatusBadge status={card.status} />
              <p className="text-xs text-muted-foreground">{card.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <AdminDataTable<FreshnessRecord>
        columns={[
          { key: "service", label: "Service", sortable: true },
          { key: "lastUpdated", label: "Last Updated", sortable: true },
          { key: "freshness", label: "Freshness", sortable: true },
          { key: "status", label: "Status", sortable: true, render: (row) => <StatusBadge status={row.status} /> }
        ]}
        rows={freshnessRows}
        rowKey={(row) => row.service}
        pageSize={5}
      />

      <AdminDataTable<SystemEventRecord>
        columns={[
          { key: "timestamp", label: "Timestamp", sortable: true },
          { key: "severity", label: "Severity", sortable: true, render: (row) => <StatusBadge status={row.severity} /> },
          { key: "service", label: "Service", sortable: true },
          { key: "message", label: "Message", sortable: true }
        ]}
        rows={systemEvents}
        rowKey={(row) => row.id}
        pageSize={5}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Admin Action Area</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          <Button variant="outline"><RefreshCw className="mr-2 h-4 w-4" />Refresh</Button>
          <Button variant="outline">Sync</Button>
          <Button variant="outline">Clear Cache</Button>
          <Button variant="outline">Reconnect</Button>
        </CardContent>
      </Card>
    </div>
  );
}
