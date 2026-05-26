"use client";

import { Copy, ExternalLink } from "lucide-react";
import { AdminDetailDrawer } from "@/components/admin/admin-detail-drawer";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { PaymentRecord } from "@/types/entities";

function copyValue(value: string) {
  if (!value) return;
  navigator.clipboard.writeText(value);
}

type PaymentDetailDrawerProps = {
  payment: PaymentRecord | null;
  onOpenChange: (open: boolean) => void;
};

export function PaymentDetailDrawer({ payment, onOpenChange }: PaymentDetailDrawerProps) {
  return (
    <AdminDetailDrawer
      open={Boolean(payment)}
      onOpenChange={onOpenChange}
      title={payment?.id ?? "Payment Detail"}
      description="Transaction metadata, profile link, notes, and review actions."
    >
      {payment ? (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardContent className="space-y-2.5 p-5 text-sm">
                <p className="font-medium">Transaction Metadata</p>
                <p className="break-all">User: {payment.userEmail}</p>
                <p>Plan: {payment.plan}</p>
                <p>Amount: {payment.amount}</p>
                <p>Token/Chain: {payment.token} / {payment.chain}</p>
                <p>Status: <StatusBadge status={payment.status} /></p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="space-y-2.5 p-5 text-sm">
                <p className="font-medium">Actions</p>
                <Button variant="outline" className="w-full justify-start">Open user profile</Button>
                <Button variant="outline" className="w-full justify-start">Approve payment</Button>
                <Button variant="outline" className="w-full justify-start">Mark failed</Button>
                <Button variant="outline" className="w-full justify-start">Add review note</Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-3 rounded-xl border border-border/70 bg-background/70 p-4 text-sm">
            <p className="font-medium">Copy values</p>
            <div className="grid gap-2">
              <Button variant="outline" className="justify-between" onClick={() => copyValue(payment.id)}>
                Copy payment ID
                <Copy className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="justify-between" onClick={() => copyValue(payment.wallet)}>
                Copy wallet address
                <Copy className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="justify-between" onClick={() => copyValue(payment.txHash)}>
                Copy transaction hash
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {payment.txHash ? (
            <Button asChild className="w-full">
              <a href={`https://etherscan.io/tx/${payment.txHash}`} target="_blank" rel="noreferrer">
                Open external transaction link
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          ) : null}

          <Card>
            <CardContent className="p-5 text-sm">
              <p className="font-medium">Notes</p>
              <p className="mt-1 break-words text-muted-foreground">{payment.notes}</p>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </AdminDetailDrawer>
  );
}
