"use client";

import { useMemo } from "react";
import { RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { FilterField } from "@/types/admin";

type AdminFilterBarProps = {
  searchPlaceholder?: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  filters: FilterField[];
  values: Record<string, string>;
  onFilterChange: (key: string, value: string) => void;
  onReset: () => void;
  sticky?: boolean;
};

export function AdminFilterBar({
  searchPlaceholder,
  searchValue,
  onSearchChange,
  filters,
  values,
  onFilterChange,
  onReset,
  sticky
}: AdminFilterBarProps) {
  const resetEnabled = useMemo(() => {
    if (searchValue) return true;
    return Object.values(values).some((value) => value && value !== "all");
  }, [searchValue, values]);

  return (
    <div className={sticky ? "sticky top-16 z-20 border-b border-border/70 bg-background/85 py-3 backdrop-blur-md" : ""}>
      <div className="rounded-2xl border border-border/70 bg-card/95 p-4 shadow-card">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder={searchPlaceholder ?? "Search"}
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>
          {filters.map((filter) => (
            <div key={filter.key} className="lg:col-span-2">
              <Select
                value={values[filter.key] ?? "all"}
                onValueChange={(value) => onFilterChange(filter.key, value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={filter.label} />
                </SelectTrigger>
                <SelectContent>
                  {filter.options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
          <div className="lg:col-span-2">
            <Button
              variant="outline"
              className="w-full"
              disabled={!resetEnabled}
              onClick={onReset}
            >
              <RotateCcw className="mr-2 h-4 w-4" /> Reset
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
