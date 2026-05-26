"use client";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

type AdminDetailDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export function AdminDetailDrawer({ open, onOpenChange, title, description, children }: AdminDetailDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="overflow-y-auto p-0 sm:max-w-2xl">
        <SheetHeader className="sticky top-0 z-10 border-b border-border/70 bg-background/90 px-6 py-5 backdrop-blur">
          <SheetTitle className="break-words text-lg tracking-tight">{title}</SheetTitle>
          {description ? <SheetDescription>{description}</SheetDescription> : null}
        </SheetHeader>
        <div className="min-w-0 p-4 sm:p-7">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
