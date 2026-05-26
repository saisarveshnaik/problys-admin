"use client";

import { useMemo, useState } from "react";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { AdminDetailDrawer } from "@/components/admin/admin-detail-drawer";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { analysisRecords } from "@/mock-data/admin-data";
import type { AnalysisRecord } from "@/types/entities";

const tabValues = ["all", "queue", "in progress", "failed", "completed", "resolved"] as const;

export default function AdminAnalysisPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabValues)[number]>("all");
  const [selected, setSelected] = useState<AnalysisRecord | null>(null);

  const filteredRows = useMemo(() => {
    if (activeTab === "all") return analysisRecords;
    return analysisRecords.filter((row) => row.status === activeTab);
  }, [activeTab]);

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Analysis"
        subtitle="Queue, failed jobs, completed reports, and resolved outcomes."
      />

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as (typeof tabValues)[number])}>
        <div className="overflow-x-auto pb-1">
          <TabsList className="min-w-max">
            <TabsTrigger value="all">All Analysis</TabsTrigger>
            <TabsTrigger value="queue">Queue</TabsTrigger>
            <TabsTrigger value="in progress">In Progress</TabsTrigger>
            <TabsTrigger value="failed">Failed</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="resolved">Resolved</TabsTrigger>
          </TabsList>
        </div>
      </Tabs>

      <AdminDataTable<AnalysisRecord>
        columns={[
          { key: "question", label: "Question", sortable: true },
          { key: "userEmail", label: "User Email", sortable: true },
          { key: "platform", label: "Platform", sortable: true },
          { key: "category", label: "Category", sortable: true },
          { key: "marketProbability", label: "Market Probability", sortable: true },
          { key: "status", label: "Status", sortable: true, render: (row) => <StatusBadge status={row.status} /> },
          { key: "progress", label: "Progress", sortable: true },
          { key: "confidence", label: "Confidence", sortable: true },
          { key: "createdDate", label: "Created Date", sortable: true }
        ]}
        rows={filteredRows}
        rowKey={(row) => row.id}
        rowActions={[
          { label: "View report", onClick: (row) => setSelected(row) },
          { label: "Retry", onClick: (row) => setSelected(row) },
          { label: "Refresh", onClick: (row) => setSelected(row) },
          { label: "Mark resolved", onClick: (row) => setSelected(row) },
          { label: "Inspect market context", onClick: (row) => setSelected(row) }
        ]}
      />

      <AdminDetailDrawer
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
        title={selected?.id ?? "Analysis Detail"}
        description="Status, result, market context, and resolution details."
      >
        {selected ? (
          <div className="space-y-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Analysis Status Panel</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 text-sm sm:grid-cols-2">
                <p><span className="text-muted-foreground">Progress:</span> {selected.progress}</p>
                <p><span className="text-muted-foreground">Current Step:</span> {selected.currentStep}</p>
                <p><span className="text-muted-foreground">ETA:</span> {selected.eta}</p>
                <p><span className="text-muted-foreground">Timestamps:</span> {selected.createdDate}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Result Panel</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p><span className="text-muted-foreground">Our Probability:</span> {selected.marketProbability}</p>
                <p><span className="text-muted-foreground">Edge:</span> Positive</p>
                <p><span className="text-muted-foreground">Confidence:</span> {selected.confidence}</p>
                <p><span className="text-muted-foreground">Summary:</span> {selected.resultSummary}</p>
                <p><span className="text-muted-foreground">Factors:</span> {selected.factors.join(", ")}</p>
                <p><span className="text-muted-foreground">Tags:</span> {selected.tags.join(", ")}</p>
                <p><span className="text-muted-foreground">Sources:</span> {selected.sources.join(", ")}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Market Context Panel</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p><span className="text-muted-foreground">Liquidity:</span> {selected.liquidity}</p>
                <p><span className="text-muted-foreground">Volume:</span> {selected.volume}</p>
                <p><span className="text-muted-foreground">Spread:</span> {selected.spread}</p>
                <p><span className="text-muted-foreground">Order Book Preview:</span> {selected.orderBookPreview}</p>
                <p><span className="text-muted-foreground">Recent Trades:</span> {selected.recentTrades}</p>
                <p><span className="text-muted-foreground">Price History:</span> {selected.priceHistory}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Resolution Panel</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p><span className="text-muted-foreground">Actual Result:</span> {selected.actualResult}</p>
                <p><span className="text-muted-foreground">Outcome Correctness:</span> {selected.correctness}</p>
                <p><span className="text-muted-foreground">Admin Note:</span> {selected.adminNote}</p>
                <Button variant="outline">Mark resolved</Button>
              </CardContent>
            </Card>
          </div>
        ) : null}
      </AdminDetailDrawer>
    </div>
  );
}
