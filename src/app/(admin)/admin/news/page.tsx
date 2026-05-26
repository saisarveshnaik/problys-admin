"use client";

import { useMemo, useState } from "react";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { NewsArticleDrawer } from "@/components/admin/drawers/news-article-drawer";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { newsRows } from "@/mock-data/admin-data";
import type { FilterField } from "@/types/admin";
import type { NewsRecord } from "@/types/entities";

const filters: FilterField[] = [
  {
    key: "category",
    label: "Category",
    options: [
      { label: "All", value: "all" },
      { label: "Crypto", value: "Crypto" },
      { label: "Macro", value: "Macro" }
    ]
  },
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
    key: "sentiment",
    label: "Sentiment",
    options: [
      { label: "All", value: "all" },
      { label: "Positive", value: "positive" },
      { label: "Neutral", value: "neutral" },
      { label: "Negative", value: "negative" }
    ]
  },
  {
    key: "fetchedDate",
    label: "Fetched Date",
    options: [
      { label: "Any", value: "all" },
      { label: "Today", value: "today" },
      { label: "Last 7d", value: "7d" }
    ]
  }
];

export default function AdminNewsPage() {
  const [search, setSearch] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({
    category: "all",
    platform: "all",
    sentiment: "all",
    fetchedDate: "all"
  });
  const [selected, setSelected] = useState<NewsRecord | null>(null);

  const filteredRows = useMemo(() => {
    return newsRows.filter((row) => {
      const searchMatch =
        !search ||
        row.question.toLowerCase().includes(search.toLowerCase()) ||
        row.category.toLowerCase().includes(search.toLowerCase());
      const categoryMatch = filterValues.category === "all" || row.category === filterValues.category;
      const platformMatch = filterValues.platform === "all" || row.platform === filterValues.platform;
      const sentimentMatch = filterValues.sentiment === "all" || row.sentimentLabel === filterValues.sentiment;
      return searchMatch && categoryMatch && platformMatch && sentimentMatch;
    });
  }, [search, filterValues]);

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="News & Sentiment"
        subtitle="Article sentiment review tied to markets and analysis outputs."
      />

      <AdminFilterBar
        searchPlaceholder="Search by question"
        searchValue={search}
        onSearchChange={setSearch}
        filters={filters}
        values={filterValues}
        onFilterChange={(key, value) => setFilterValues((prev) => ({ ...prev, [key]: value }))}
        onReset={() => {
          setSearch("");
          setFilterValues({ category: "all", platform: "all", sentiment: "all", fetchedDate: "all" });
        }}
      />

      <AdminDataTable<NewsRecord>
        columns={[
          { key: "question", label: "Question", sortable: true },
          { key: "platform", label: "Platform", sortable: true },
          { key: "category", label: "Category", sortable: true },
          { key: "articleCount", label: "Article Count", sortable: true },
          { key: "sentimentScore", label: "Sentiment Score", sortable: true },
          { key: "sentimentLabel", label: "Sentiment Label", sortable: true, render: (row) => <StatusBadge status={row.sentimentLabel} /> },
          { key: "fetchedTime", label: "Fetched Time", sortable: true }
        ]}
        rows={filteredRows}
        rowKey={(row) => row.id}
        rowActions={[
          { label: "Open article drawer", onClick: (row) => setSelected(row) },
          { label: "Refresh articles", onClick: (row) => setSelected(row) },
          { label: "Remove stale item", onClick: (row) => setSelected(row) },
          { label: "Open related market", onClick: (row) => setSelected(row) },
          { label: "Open related analysis", onClick: (row) => setSelected(row) }
        ]}
      />

      <NewsArticleDrawer item={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </div>
  );
}
