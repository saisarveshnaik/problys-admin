"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { WaitlistDetailDrawer } from "@/components/admin/drawers/waitlist-detail-drawer";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminMetricGrid } from "@/components/admin/admin-metric-grid";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Button } from "@/components/ui/button";
import { waitlistMetrics, waitlistRows } from "@/mock-data/admin-data";
import type { FilterField } from "@/types/admin";
import type { WaitlistRecord } from "@/types/entities";

const filters: FilterField[] = [
  {
    key: "platform",
    label: "Platform",
    options: [
      { label: "All", value: "all" },
      { label: "Polymarket", value: "Polymarket" },
      { label: "Kalshi", value: "Kalshi" }
    ]
  },
  {
    key: "interest",
    label: "Interest",
    options: [
      { label: "All", value: "all" },
      { label: "Crypto", value: "Crypto" },
      { label: "Macro", value: "Macro" }
    ]
  },
  {
    key: "date",
    label: "Date",
    options: [
      { label: "Any", value: "all" },
      { label: "Last 7 days", value: "7d" },
      { label: "Last 30 days", value: "30d" }
    ]
  },
  {
    key: "contactStatus",
    label: "Contact Status",
    options: [
      { label: "All", value: "all" },
      { label: "New", value: "new" },
      { label: "Contacted", value: "contacted" }
    ]
  }
];

export default function AdminWaitlistPage() {
  const [search, setSearch] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({
    platform: "all",
    interest: "all",
    date: "all",
    contactStatus: "all"
  });
  const [selected, setSelected] = useState<WaitlistRecord | null>(null);

  const rows = useMemo(() => {
    return waitlistRows.filter((entry) => {
      const searchMatch = !search || entry.name.toLowerCase().includes(search.toLowerCase()) || entry.email.toLowerCase().includes(search.toLowerCase());
      const platformMatch = filterValues.platform === "all" || entry.platform === filterValues.platform;
      const interestMatch = filterValues.interest === "all" || entry.interest === filterValues.interest;
      const contactMatch = filterValues.contactStatus === "all" || entry.contactStatus === filterValues.contactStatus;
      return searchMatch && platformMatch && interestMatch && contactMatch;
    });
  }, [search, filterValues]);

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Waitlist"
        subtitle="Lead review, contact workflows, and export controls."
        primaryAction={{ label: "Export CSV", variant: "outline" }}
      />

      <AdminMetricGrid metrics={waitlistMetrics} />

      <AdminFilterBar
        searchPlaceholder="Search name or email"
        searchValue={search}
        onSearchChange={setSearch}
        filters={filters}
        values={filterValues}
        onFilterChange={(key, value) => setFilterValues((prev) => ({ ...prev, [key]: value }))}
        onReset={() => {
          setSearch("");
          setFilterValues({ platform: "all", interest: "all", date: "all", contactStatus: "all" });
        }}
      />

      <AdminDataTable<WaitlistRecord>
        columns={[
          { key: "position", label: "Position", sortable: true },
          { key: "name", label: "Name", sortable: true },
          { key: "email", label: "Email", sortable: true },
          { key: "platform", label: "Platform", sortable: true },
          { key: "interest", label: "Interest", sortable: true },
          { key: "twitter", label: "Twitter", sortable: true },
          { key: "agreement", label: "Agreement", sortable: true },
          { key: "createdDate", label: "Created Date", sortable: true }
        ]}
        rows={rows}
        rowKey={(row) => row.id}
        rowActions={[
          { label: "Open detail", onClick: (row) => setSelected(row) },
          { label: "Mark contacted", onClick: () => {} },
          { label: "Add note", onClick: (row) => setSelected(row) }
        ]}
      />

      <div className="flex justify-end">
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" /> Export CSV
        </Button>
      </div>

      <WaitlistDetailDrawer entry={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </div>
  );
}
