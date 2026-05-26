"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import {
  Bell,
  CreditCard,
  Database,
  FileSearch,
  LayoutDashboard,
  LineChart,
  ListChecks,
  LogOut,
  Menu,
  Newspaper,
  Search,
  Server,
  Settings,
  SlidersHorizontal,
  UserCircle,
  Users
} from "lucide-react";
import { ADMIN_NAV_ITEMS, ENVIRONMENT_LABEL } from "@/constants/admin-nav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/admin/theme-toggle";
import { cn } from "@/lib/utils";

const navIcons = {
  LayoutDashboard,
  Users,
  CreditCard,
  FileSearch,
  LineChart,
  Database,
  SlidersHorizontal,
  ListChecks,
  Newspaper,
  Server,
  Settings
};

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1.5 p-4">
      {ADMIN_NAV_ITEMS.map((item) => {
        const Icon = navIcons[item.icon as keyof typeof navIcons] ?? LayoutDashboard;
        const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href as Route}
            onClick={onNavigate}
            className={cn(
              "group flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
              active
                ? "border border-primary/15 bg-primary/10 text-primary shadow-card"
                : "border border-transparent text-muted-foreground hover:border-border/70 hover:bg-accent/70 hover:text-foreground"
            )}
          >
            <Icon className={cn("h-4 w-4 transition-transform duration-200", active ? "" : "group-hover:scale-105")} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-border/70 bg-card/70 backdrop-blur lg:flex lg:flex-col">
          <div className="border-b border-border/70 px-5 py-5">
            <p className="text-[13px] font-semibold tracking-[0.08em] text-muted-foreground">Problys Admin</p>
          </div>
          <SidebarNav />
        </aside>

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
            <div className="flex h-16 w-full items-center gap-2 px-3 sm:gap-3 sm:px-6">
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Open sidebar">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-72 p-0 sm:max-w-none">
                    <div className="flex items-center justify-between border-b border-border/70 px-4 py-4">
                      <p className="text-sm font-semibold tracking-wide">Problys Admin</p>
                    </div>
                    <SidebarNav onNavigate={() => {}} />
                  </SheetContent>
                </Sheet>
              </div>

              <div className="relative hidden flex-1 md:block">
                <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  className="h-10 max-w-xl pl-9"
                  placeholder="Search users, markets, payments, analysis"
                />
              </div>

              <Badge className="hidden border border-amber-200/70 bg-amber-50/80 text-amber-700 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300 sm:inline-flex">
                {ENVIRONMENT_LABEL}
              </Badge>

              <Button variant="ghost" size="icon" asChild className="hidden sm:inline-flex">
                <Link href="/admin/settings" aria-label="Settings">
                  <Settings className="h-4 w-4" />
                </Link>
              </Button>

              <Button variant="ghost" size="icon" className="relative hidden sm:inline-flex" aria-label="Notifications">
                <Bell className="h-4 w-4" />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
              </Button>

              <ThemeToggle />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-0 rounded-xl px-2 sm:gap-2 sm:px-3">
                    <UserCircle className="h-4 w-4" />
                    <span className="hidden sm:inline">Admin</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/admin/settings">Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
