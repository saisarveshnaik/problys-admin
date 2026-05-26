"use client";

import { Copy, ExternalLink } from "lucide-react";
import { useParams } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { markets } from "@/mock-data/admin-data";

function copyValue(value: string) {
  navigator.clipboard.writeText(value);
}

export default function AdminMarketDetailPage() {
  const params = useParams<{ slug: string }>();
  const market = markets.find((entry) => entry.slug === params.slug);

  if (!market) {
    return (
      <div className="rounded-lg border bg-card p-6 shadow-card">
        <p className="text-sm text-muted-foreground">Market not found.</p>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Market Detail"
        subtitle="Preview public market display and manage admin metadata."
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">Public Market Preview Section</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="text-base font-semibold">{market.question}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              <p><span className="text-muted-foreground">Venue:</span> {market.venue}</p>
              <p><span className="text-muted-foreground">Category:</span> {market.category}</p>
              <p><span className="text-muted-foreground">Status:</span> <StatusBadge status={market.status} /></p>
              <p><span className="text-muted-foreground">Close Date:</span> {market.closeDate}</p>
              <p><span className="text-muted-foreground">Probability:</span> {market.probability}</p>
              <p><span className="text-muted-foreground">Liquidity:</span> {market.liquidity}</p>
              <p><span className="text-muted-foreground">Volume:</span> {market.volume}</p>
            </div>
            <p className="break-words"><span className="text-muted-foreground">Description:</span> {market.description}</p>
            <p className="break-words"><span className="text-muted-foreground">Resolution Criteria:</span> {market.resolutionCriteria}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Admin Metadata Panel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="break-all"><span className="text-muted-foreground">Slug:</span> {market.slug}</p>
            <p className="break-all"><span className="text-muted-foreground">Source Key:</span> {market.metadata.sourceKey}</p>
            <p className="break-all"><span className="text-muted-foreground">Platform:</span> {market.metadata.platform}</p>
            <p className="break-all"><span className="text-muted-foreground">Event ID:</span> {market.metadata.eventId}</p>
            <p className="break-all"><span className="text-muted-foreground">Market ID:</span> {market.metadata.marketId}</p>
            <p className="break-all"><span className="text-muted-foreground">Condition ID:</span> {market.metadata.conditionId}</p>
            <p className="break-all"><span className="text-muted-foreground">Ticker:</span> {market.metadata.ticker}</p>
            <p className="break-all"><span className="text-muted-foreground">Source Market ID:</span> {market.metadata.sourceMarketId}</p>
            <div className="grid gap-2 pt-2">
              <Button variant="outline" className="w-full justify-between" onClick={() => copyValue(JSON.stringify(market.metadata))}>
                Copy metadata
                <Copy className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between">Open source market <ExternalLink className="ml-2 h-4 w-4" /></Button>
              <Button variant="outline" className="w-full justify-start">Request analysis</Button>
              <Button variant="outline" className="w-full justify-start">Add override</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
