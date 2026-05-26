"use client";

import { useMemo, useState } from "react";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminMetricGrid } from "@/components/admin/admin-metric-grid";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { PaymentDetailDrawer } from "@/components/admin/drawers/payment-detail-drawer";
import { StatusBadge } from "@/components/admin/status-badge";
import { payments } from "@/mock-data/admin-data";
import type { FilterField } from "@/types/admin";
import type { PaymentRecord } from "@/types/entities";

const paymentFilters: FilterField[] = [
  {
    key: "status",
    label: "Status",
    options: [
      { label: "All", value: "all" },
      { label: "Initiated", value: "initiated" },
      { label: "Submitted", value: "submitted" },
      { label: "Confirmed", value: "confirmed" },
      { label: "Failed", value: "failed" }
    ]
  },
  {
    key: "plan",
    label: "Plan",
    options: [
      { label: "All", value: "all" },
      { label: "Pro Monthly", value: "Pro Monthly" },
      { label: "Pro Annual", value: "Pro Annual" },
      { label: "Team Monthly", value: "Team Monthly" }
    ]
  },
  {
    key: "chain",
    label: "Chain",
    options: [
      { label: "All", value: "all" },
      { label: "Ethereum", value: "Ethereum" },
      { label: "Polygon", value: "Polygon" },
      { label: "Base", value: "Base" }
    ]
  },
  {
    key: "token",
    label: "Token",
    options: [
      { label: "All", value: "all" },
      { label: "USDC", value: "USDC" },
      { label: "USDT", value: "USDT" }
    ]
  },
  {
    key: "dateRange",
    label: "Date Range",
    options: [
      { label: "Any", value: "all" },
      { label: "Last 24h", value: "24h" },
      { label: "Last 7d", value: "7d" }
    ]
  },
  {
    key: "method",
    label: "Payment Method",
    options: [
      { label: "All", value: "all" },
      { label: "Onchain", value: "onchain" },
      { label: "Card", value: "card" }
    ]
  }
];

export default function AdminPaymentsPage() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({
    status: "all",
    plan: "all",
    chain: "all",
    token: "all",
    dateRange: "all",
    method: "all"
  });
  const [selectedPayment, setSelectedPayment] = useState<PaymentRecord | null>(null);

  const summaryMetrics = useMemo(() => {
    const confirmed = payments.filter((payment) => payment.status === "confirmed").length;
    const submitted = payments.filter((payment) => payment.status === "submitted").length;
    const failed = payments.filter((payment) => payment.status === "failed").length;
    const totalPaid = payments.length;
    return [
      { label: "Total Paid", value: String(totalPaid) },
      { label: "Confirmed Payments", value: String(confirmed), status: "success" as const },
      { label: "Submitted Payments", value: String(submitted), status: "pending" as const },
      { label: "Failed Payments", value: String(failed), status: "error" as const },
      { label: "Average Order Value", value: "$126.50" }
    ];
  }, []);

  const filteredRows = useMemo(() => {
    return payments.filter((payment) => {
      const searchMatch =
        !search ||
        payment.id.toLowerCase().includes(search.toLowerCase()) ||
        payment.userEmail.toLowerCase().includes(search.toLowerCase());
      const statusMatch = filters.status === "all" || payment.status === filters.status;
      const planMatch = filters.plan === "all" || payment.plan === filters.plan;
      const chainMatch = filters.chain === "all" || payment.chain === filters.chain;
      const tokenMatch = filters.token === "all" || payment.token === filters.token;
      const methodMatch = filters.method === "all" || payment.method === filters.method;
      return searchMatch && statusMatch && planMatch && chainMatch && tokenMatch && methodMatch;
    });
  }, [filters, search]);

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Payments"
        subtitle="Transaction operations, review states, and settlement details."
      />

      <AdminMetricGrid metrics={summaryMetrics} />

      <AdminFilterBar
        searchPlaceholder="Search payment ID or user email"
        searchValue={search}
        onSearchChange={setSearch}
        filters={paymentFilters}
        values={filters}
        onFilterChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))}
        onReset={() => {
          setSearch("");
          setFilters({ status: "all", plan: "all", chain: "all", token: "all", dateRange: "all", method: "all" });
        }}
        sticky
      />

      <AdminDataTable<PaymentRecord>
        columns={[
          { key: "id", label: "Payment ID", sortable: true },
          { key: "userEmail", label: "User Email", sortable: true },
          { key: "plan", label: "Plan", sortable: true },
          { key: "amount", label: "Amount", sortable: true },
          { key: "token", label: "Token", sortable: true },
          { key: "chain", label: "Chain", sortable: true },
          { key: "wallet", label: "Wallet", sortable: true },
          { key: "txHash", label: "Transaction Hash", sortable: true },
          {
            key: "status",
            label: "Status",
            sortable: true,
            render: (row) => <StatusBadge status={row.status} />
          },
          { key: "createdDate", label: "Created Date", sortable: true }
        ]}
        rows={filteredRows}
        rowKey={(row) => row.id}
        rowActions={[
          {
            label: "Open detail",
            onClick: (row) => setSelectedPayment(row)
          }
        ]}
      />

      <PaymentDetailDrawer payment={selectedPayment} onOpenChange={(open) => !open && setSelectedPayment(null)} />
    </div>
  );
}
