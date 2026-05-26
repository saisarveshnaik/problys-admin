"use client";

import { useState } from "react";
import { AdminDetailDrawer } from "@/components/admin/admin-detail-drawer";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { WaitlistRecord } from "@/types/entities";

type WaitlistDetailDrawerProps = {
  entry: WaitlistRecord | null;
  onOpenChange: (open: boolean) => void;
};

export function WaitlistDetailDrawer({ entry, onOpenChange }: WaitlistDetailDrawerProps) {
  const [note, setNote] = useState("");

  return (
    <AdminDetailDrawer
      open={Boolean(entry)}
      onOpenChange={onOpenChange}
      title={entry?.name ?? "Waitlist Detail"}
      description="Profile, interest text, notes, and contact history."
    >
      {entry ? (
        <div className="space-y-5 text-sm">
          <Card>
            <CardContent className="space-y-2.5 p-5">
              <p className="break-all"><span className="text-muted-foreground">Profile:</span> {entry.name} ({entry.email})</p>
              <p><span className="text-muted-foreground">Platform:</span> {entry.platform}</p>
              <p><span className="text-muted-foreground">Interest:</span> {entry.interest}</p>
              <p className="break-words"><span className="text-muted-foreground">Interest Text:</span> {entry.interestText}</p>
              <p><span className="text-muted-foreground">Contact Status:</span> <StatusBadge status={entry.contactStatus} /></p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-2.5 p-5">
              <p className="font-medium">Contact History</p>
              {entry.contactHistory.map((item) => (
                <p key={item} className="text-muted-foreground">- {item}</p>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3 p-5">
              <p className="font-medium">Note Actions</p>
              <Textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Add internal note" />
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button variant="outline">Mark contacted</Button>
                <Button>Add note</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </AdminDetailDrawer>
  );
}
