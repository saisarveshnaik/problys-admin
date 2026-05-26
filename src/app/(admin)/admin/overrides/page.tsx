"use client";

import { useMemo, useState } from "react";
import { AdminDataTable } from "@/components/admin/admin-data-table";
import { AdminFilterBar } from "@/components/admin/admin-filter-bar";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ConfirmActionDialog } from "@/components/admin/forms/confirm-action-dialog";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { overrides } from "@/mock-data/admin-data";
import type { FilterField } from "@/types/admin";
import type { OverrideRecord } from "@/types/entities";

const filterFields: FilterField[] = [
  {
    key: "type",
    label: "Type",
    options: [
      { label: "All", value: "all" },
      { label: "Slug", value: "slug" },
      { label: "Keyword", value: "keyword" }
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
    label: "Active State",
    options: [
      { label: "All", value: "all" },
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" }
    ]
  }
];

type OverrideFormState = {
  type: "slug" | "keyword";
  value: string;
  category: string;
  tags: string;
  active: boolean;
  note: string;
};

const initialForm: OverrideFormState = {
  type: "slug",
  value: "",
  category: "",
  tags: "",
  active: true,
  note: ""
};

function validate(form: OverrideFormState, rows: OverrideRecord[]) {
  const errors: string[] = [];
  if (!form.category) errors.push("Missing category");
  if (rows.some((row) => row.value.toLowerCase() === form.value.toLowerCase())) errors.push("Duplicate value");
  if (form.tags.split(",").some((tag) => tag.trim().includes("!"))) errors.push("Invalid tags");
  return errors;
}

export default function AdminOverridesPage() {
  const [form, setForm] = useState<OverrideFormState>(initialForm);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({ type: "all", category: "all", active: "all" });
  const [rows, setRows] = useState(overrides);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const validationErrors = validate(form, rows);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const searchMatch = !search || row.value.toLowerCase().includes(search.toLowerCase()) || row.note.toLowerCase().includes(search.toLowerCase());
      const typeMatch = filters.type === "all" || row.type === filters.type;
      const categoryMatch = filters.category === "all" || row.category === filters.category;
      const activeMatch = filters.active === "all" || (filters.active === "active" ? row.active : !row.active);
      return searchMatch && typeMatch && categoryMatch && activeMatch;
    });
  }, [rows, search, filters]);

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title="Overrides"
        subtitle="Force market slugs or keywords into desired categories and tags."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Create Override Form</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          <div className="space-y-2 xl:col-span-1">
            <Label>Type</Label>
            <Select value={form.type} onValueChange={(value) => setForm((prev) => ({ ...prev, type: value as "slug" | "keyword" }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="slug">Slug</SelectItem>
                <SelectItem value="keyword">Keyword</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 xl:col-span-1">
            <Label>Value</Label>
            <Input value={form.value} onChange={(event) => setForm((prev) => ({ ...prev, value: event.target.value }))} />
          </div>
          <div className="space-y-2 xl:col-span-1">
            <Label>Category</Label>
            <Input value={form.category} onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))} />
          </div>
          <div className="space-y-2 xl:col-span-1">
            <Label>Tags</Label>
            <Input value={form.tags} onChange={(event) => setForm((prev) => ({ ...prev, tags: event.target.value }))} placeholder="comma,separated" />
          </div>
          <div className="space-y-2 xl:col-span-1">
            <Label>Active</Label>
            <div className="flex h-10 items-center rounded-xl border border-border/70 bg-background/70 px-3.5">
              <Switch checked={form.active} onCheckedChange={(checked) => setForm((prev) => ({ ...prev, active: checked }))} />
            </div>
          </div>
          <div className="space-y-2 xl:col-span-1">
            <Label>Note</Label>
            <Textarea value={form.note} onChange={(event) => setForm((prev) => ({ ...prev, note: event.target.value }))} className="min-h-10" />
          </div>
          <div className="md:col-span-2 xl:col-span-6">
            <Button
              disabled={!form.value || validationErrors.length > 0}
              onClick={() => {
                const next: OverrideRecord = {
                  id: `ovr_${rows.length + 1}`,
                  type: form.type,
                  value: form.value,
                  category: form.category,
                  tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
                  note: form.note,
                  active: form.active,
                  updatedDate: "2026-05-25"
                };
                setRows((prev) => [next, ...prev]);
                setForm(initialForm);
              }}
            >
              Create override
            </Button>
          </div>
          {validationErrors.length ? (
            <div className="md:col-span-2 xl:col-span-6 rounded-xl border border-amber-200/70 bg-amber-50/80 p-3 text-sm text-amber-700">
              Validation states: {validationErrors.join(", ")}
            </div>
          ) : null}
        </CardContent>
      </Card>

      <AdminFilterBar
        searchPlaceholder="Keyword search"
        searchValue={search}
        onSearchChange={setSearch}
        filters={filterFields}
        values={filters}
        onFilterChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))}
        onReset={() => {
          setSearch("");
          setFilters({ type: "all", category: "all", active: "all" });
        }}
      />

      <AdminDataTable<OverrideRecord>
        columns={[
          { key: "type", label: "Type", sortable: true },
          { key: "value", label: "Value", sortable: true },
          { key: "category", label: "Category", sortable: true },
          { key: "tags", label: "Tags", render: (row) => row.tags.join(", ") },
          { key: "note", label: "Note", sortable: true },
          {
            key: "active",
            label: "Active",
            sortable: true,
            render: (row) => <StatusBadge status={row.active ? "active" : "inactive"} />
          },
          { key: "updatedDate", label: "Updated Date", sortable: true }
        ]}
        rows={filteredRows}
        rowKey={(row) => row.id}
        rowActions={[
          { label: "Edit", onClick: (row) => setForm({ type: row.type, value: row.value, category: row.category, tags: row.tags.join(","), active: row.active, note: row.note }) },
          { label: "Disable", onClick: (row) => setRows((prev) => prev.map((entry) => entry.id === row.id ? { ...entry, active: false } : entry)) },
          {
            label: "Delete",
            destructive: true,
            onClick: (row) => {
              setPendingDelete(row.id);
              setConfirmOpen(true);
            }
          }
        ]}
      />

      <ConfirmActionDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete override"
        description="This will remove the override rule from the table."
        confirmLabel="Delete"
        onConfirm={() => pendingDelete && setRows((prev) => prev.filter((row) => row.id !== pendingDelete))}
      />
    </div>
  );
}
