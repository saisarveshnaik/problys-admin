"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { users } from "@/mock-data/admin-data";
import type { FilterField } from "@/types/admin";
import type { UserRecord } from "@/types/entities";

const userFilters: FilterField[] = [
  {
    key: "plan",
    label: "Plan",
    options: [
      { label: "All Plans", value: "all" },
      { label: "Free", value: "free" },
      { label: "Pro", value: "pro" },
      { label: "Team", value: "team" }
    ]
  },
  {
    key: "verified",
    label: "Verification",
    options: [
      { label: "All States", value: "all" },
      { label: "Verified", value: "verified" },
      { label: "Unverified", value: "unverified" }
    ]
  },
  {
    key: "signupDate",
    label: "Signup Date",
    options: [
      { label: "All Dates", value: "all" },
      { label: "Last 7 days", value: "7d" },
      { label: "Last 30 days", value: "30d" }
    ]
  },
  {
    key: "lastLogin",
    label: "Last Login",
    options: [
      { label: "Any", value: "all" },
      { label: "Today", value: "today" },
      { label: "Last 7 days", value: "7d" }
    ]
  }
];

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({
    plan: "all",
    verified: "all",
    signupDate: "all",
    lastLogin: "all"
  });
  const router = useRouter();

  const filteredRows = useMemo(() => {
    return users.filter((user) => {
      const searchMatch =
        !search ||
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());
      const planMatch = filters.plan === "all" || user.plan === filters.plan;
      const verifiedMatch = filters.verified === "all" || user.verified === filters.verified;
      return searchMatch && planMatch && verifiedMatch;
    });
  }, [search, filters]);

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Users"
        subtitle="Search and manage user accounts, plan status, verification, and activity."
      />

      <AdminFilterBar
        searchPlaceholder="Search name or email"
        searchValue={search}
        onSearchChange={setSearch}
        filters={userFilters}
        values={filters}
        onFilterChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))}
        onReset={() => {
          setSearch("");
          setFilters({ plan: "all", verified: "all", signupDate: "all", lastLogin: "all" });
        }}
        sticky
      />

      <AdminDataTable<UserRecord>
        columns={[
          {
            key: "name",
            label: "Name",
            sortable: true,
            render: (row) => (
              <div className="space-y-1">
                <Link className="font-medium hover:underline" href={`/admin/users/${row.id}`}>
                  {row.name}
                </Link>
                <p className="text-xs text-muted-foreground">{row.id}</p>
              </div>
            )
          },
          { key: "email", label: "Email", sortable: true },
          { key: "plan", label: "Selected Plan", sortable: true },
          {
            key: "verified",
            label: "Verified",
            sortable: true,
            render: (row) => <StatusBadge status={row.verified} />
          },
          { key: "analysesCount", label: "Analyses Count", sortable: true },
          { key: "paymentsCount", label: "Payments Count", sortable: true },
          { key: "createdDate", label: "Created Date", sortable: true },
          { key: "lastLogin", label: "Last Login", sortable: true }
        ]}
        rows={filteredRows}
        rowKey={(row) => row.id}
        rowActions={[
          { label: "View profile", onClick: (row) => router.push(`/admin/users/${row.id}`) },
          { label: "View payments", onClick: (row) => router.push(`/admin/payments?user=${row.id}`) },
          { label: "View analysis history", onClick: (row) => router.push(`/admin/analysis?user=${row.id}`) }
        ]}
      />
    </div>
  );
}
