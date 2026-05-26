"use client";

import { useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { marketSources } from "@/mock-data/admin-data";
import type { FilterField } from "@/types/admin";
import type { MarketSourceRecord } from "@/types/entities";

const filters: FilterField[] = [
  {
    key: "state",
    label: "State",
    options: [
      { label: "All", value: "all" },
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
      { label: "Mapped", value: "mapped" },
      { label: "Unmapped", value: "unmapped" }
    ]
  }
];

const categories = ["Crypto", "Macro", "Sports", "Politics", "Energy"];

export default function AdminMarketSourcesPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({ state: "all" });
  const [rows, setRows] = useState(marketSources);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const platformMatch = activeTab === "All" || row.platform === activeTab;
      const searchMatch =
        !search ||
        row.sourceKey.toLowerCase().includes(search.toLowerCase()) ||
        row.label.toLowerCase().includes(search.toLowerCase());

      let stateMatch = true;
      if (filterValues.state === "active") stateMatch = row.active;
      if (filterValues.state === "inactive") stateMatch = !row.active;
      if (filterValues.state === "mapped") stateMatch = Boolean(row.mappedCategory);
      if (filterValues.state === "unmapped") stateMatch = !row.mappedCategory;

      return platformMatch && searchMatch && stateMatch;
    });
  }, [rows, activeTab, search, filterValues]);

  const updateRow = (id: string, partial: Partial<MarketSourceRecord>) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, ...partial } : row)));
  };

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Market Sources"
        subtitle="Control Polymarket and Kalshi source category mapping and active visibility."
        primaryAction={{ label: "Sync Sources" }}
        secondaryAction={{ label: "Refresh Table", variant: "outline" }}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="overflow-x-auto pb-1">
          <TabsList className="min-w-max">
            <TabsTrigger value="All">All</TabsTrigger>
            <TabsTrigger value="Polymarket">Polymarket</TabsTrigger>
            <TabsTrigger value="Kalshi">Kalshi</TabsTrigger>
          </TabsList>
        </div>
      </Tabs>

      <AdminFilterBar
        searchPlaceholder="Search source key or label"
        searchValue={search}
        onSearchChange={setSearch}
        filters={filters}
        values={filterValues}
        onFilterChange={(key, value) => setFilterValues((prev) => ({ ...prev, [key]: value }))}
        onReset={() => {
          setSearch("");
          setFilterValues({ state: "all" });
        }}
      />

      <AdminDataTable<MarketSourceRecord>
        columns={[
          { key: "platform", label: "Platform", sortable: true },
          { key: "sourceKey", label: "Source Key", sortable: true },
          { key: "label", label: "Label", sortable: true },
          {
            key: "mappedCategory",
            label: "Mapped Category",
            render: (row) => (
              <Select
                value={row.mappedCategory || "unmapped"}
                onValueChange={(value) => updateRow(row.id, { mappedCategory: value === "unmapped" ? "" : value })}
              >
                <SelectTrigger className="h-8 w-40">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unmapped">Unmapped</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )
          },
          {
            key: "active",
            label: "Active",
            sortable: true,
            render: (row) => (
              <div className="flex items-center gap-2">
                <Switch checked={row.active} onCheckedChange={(value) => updateRow(row.id, { active: value })} />
                <StatusBadge status={row.active ? "active" : "inactive"} />
              </div>
            )
          },
          { key: "marketCount", label: "Market Count", sortable: true },
          { key: "lastSeen", label: "Last Seen", sortable: true }
        ]}
        rows={filteredRows}
        rowKey={(row) => row.id}
        rowActions={[
          { label: "Sync source", onClick: () => {} },
          { label: "Refresh row", onClick: () => {} }
        ]}
      />

      <div className="flex justify-end">
        <Button variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" /> Refresh Table
        </Button>
      </div>
    </div>
  );
}
