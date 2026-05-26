"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { markets } from "@/mock-data/admin-data";
import type { FilterField } from "@/types/admin";
import type { MarketRecord } from "@/types/entities";

const marketFilters: FilterField[] = [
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
    key: "category",
    label: "Category",
    options: [
      { label: "All", value: "all" },
      { label: "Crypto", value: "Crypto" },
      { label: "Macro", value: "Macro" },
      { label: "Sports", value: "Sports" }
    ]
  },
  {
    key: "active",
    label: "Active Status",
    options: [
      { label: "All", value: "all" },
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" }
    ]
  },
  {
    key: "closingDate",
    label: "Closing Date",
    options: [
      { label: "Any", value: "all" },
      { label: "This Week", value: "week" },
      { label: "This Month", value: "month" }
    ]
  },
  {
    key: "liquidity",
    label: "Liquidity Band",
    options: [
      { label: "All", value: "all" },
      { label: "< $5M", value: "low" },
      { label: "$5M - $10M", value: "mid" },
      { label: "> $10M", value: "high" }
    ]
  },
  {
    key: "volume",
    label: "Volume Band",
    options: [
      { label: "All", value: "all" },
      { label: "< $2M", value: "low" },
      { label: "$2M - $5M", value: "mid" },
      { label: "> $5M", value: "high" }
    ]
  }
];

export default function AdminMarketsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({
    platform: "all",
    category: "all",
    active: "all",
    closingDate: "all",
    liquidity: "all",
    volume: "all"
  });

  const filteredRows = useMemo(() => {
    return markets.filter((market) => {
      const searchMatch =
        !search ||
        market.question.toLowerCase().includes(search.toLowerCase()) ||
        market.slug.toLowerCase().includes(search.toLowerCase()) ||
        market.eventTitle.toLowerCase().includes(search.toLowerCase()) ||
        market.sourceId.toLowerCase().includes(search.toLowerCase());
      const platformMatch = filters.platform === "all" || market.platform === filters.platform;
      const categoryMatch = filters.category === "all" || market.category === filters.category;
      const activeMatch = filters.active === "all" || market.activeStatus === filters.active;
      return searchMatch && platformMatch && categoryMatch && activeMatch;
    });
  }, [filters, search]);

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Markets"
        subtitle="Review listed markets and display metadata for admin operations."
      />

      <AdminFilterBar
        searchPlaceholder="Search question, slug, event title, or source ID"
        searchValue={search}
        onSearchChange={setSearch}
        filters={marketFilters}
        values={filters}
        onFilterChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))}
        onReset={() => {
          setSearch("");
          setFilters({ platform: "all", category: "all", active: "all", closingDate: "all", liquidity: "all", volume: "all" });
        }}
        sticky
      />

      <AdminDataTable<MarketRecord>
        columns={[
          {
            key: "question",
            label: "Question",
            sortable: true,
            render: (row) => (
              <div>
                <Link className="font-medium hover:underline" href={`/admin/markets/${row.slug}`}>
                  {row.question}
                </Link>
                <p className="text-xs text-muted-foreground">{row.slug}</p>
              </div>
            )
          },
          { key: "platform", label: "Platform", sortable: true },
          { key: "category", label: "Category", sortable: true },
          { key: "probability", label: "Probability", sortable: true },
          { key: "liquidity", label: "Liquidity", sortable: true },
          { key: "volume", label: "Volume", sortable: true },
          { key: "closeDate", label: "Closing Date", sortable: true },
          {
            key: "sourceId",
            label: "Source Link",
            render: (row) => (
              <a className="text-primary underline-offset-2 hover:underline" href="#">
                {row.sourceId}
              </a>
            )
          },
          {
            key: "activeStatus",
            label: "Active",
            sortable: true,
            render: (row) => <StatusBadge status={row.activeStatus} />
          }
        ]}
        rows={filteredRows}
        rowKey={(row) => row.slug}
        rowActions={[{ label: "View detail", onClick: (row) => router.push(`/admin/markets/${row.slug}`) }]}
      />
    </div>
  );
}
