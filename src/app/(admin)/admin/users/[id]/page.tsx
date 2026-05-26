"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { analysisRecords, payments, users } from "@/mock-data/admin-data";

const timelineItems = [
  "Registration completed",
  "Login from web",
  "Payment submitted",
  "Analysis request created"
];

export default function AdminUserDetailPage() {
  const params = useParams<{ id: string }>();
  const user = useMemo(() => users.find((entry) => entry.id === params.id), [params.id]);
  const [note, setNote] = useState("");

  if (!user) {
    return (
      <div className="rounded-2xl border border-border/70 bg-card/95 p-6 shadow-card">
        <p className="text-sm text-muted-foreground">User not found.</p>
      </div>
    );
  }

  const userPayments = payments.filter((payment) => payment.userEmail === user.email);
  const userAnalyses = analysisRecords.filter((analysis) => analysis.userEmail === user.email);

  return (
    <div className="min-w-0 space-y-6">
      <AdminPageHeader
        title={user.name}
        subtitle="User profile, activity timeline, payments, analysis history, and admin notes."
        metadataStatus={user.verified}
      />

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">Profile Summary</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="font-medium">{user.email}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Plan</p>
              <p className="font-medium uppercase">{user.plan}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Created Date</p>
              <p className="font-medium">{user.createdDate}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Last Login</p>
              <p className="font-medium">{user.lastLogin}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Admin Actions Panel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">Update plan</Button>
            <Button variant="outline" className="w-full justify-start">Mark verified</Button>
            <Button variant="outline" className="w-full justify-start">Revoke sessions</Button>
            <div className="space-y-3 pt-2">
              <Label htmlFor="admin-note">Add note</Label>
              <Textarea id="admin-note" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Write admin note" />
              <Button className="w-full">Save note</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">User Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {timelineItems.map((item, index) => (
              <div key={item} className="flex flex-col gap-2 rounded-xl border border-border/70 bg-background/70 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                <p className="break-words">{item}</p>
                <span className="text-xs text-muted-foreground">Event {index + 1}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview">
        <div className="overflow-x-auto pb-1">
          <TabsList className="min-w-max">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="overview">
          <Card>
            <CardContent className="pt-4 text-sm text-muted-foreground">
              Overview includes profile summary, timeline, and action controls for this user.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="payments">
          <Card>
            <CardContent className="space-y-3 pt-4">
              {userPayments.length ? userPayments.map((payment) => (
                <div key={payment.id} className="flex min-w-0 flex-col gap-2 rounded-xl border border-border/70 bg-background/70 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                  <p className="break-words">{payment.id} | {payment.amount} | {payment.createdDate}</p>
                  <StatusBadge status={payment.status} />
                </div>
              )) : <p className="text-sm text-muted-foreground">No payments found.</p>}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="analysis">
          <Card>
            <CardContent className="space-y-3 pt-4">
              {userAnalyses.length ? userAnalyses.map((analysis) => (
                <div key={analysis.id} className="flex min-w-0 flex-col gap-2 rounded-xl border border-border/70 bg-background/70 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                  <p className="break-words">{analysis.id} | {analysis.question}</p>
                  <StatusBadge status={analysis.status} />
                </div>
              )) : <p className="text-sm text-muted-foreground">No analysis records found.</p>}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="activity">
          <Card>
            <CardContent className="pt-4 text-sm text-muted-foreground">
              Registration, login, payments, and analysis requests are tracked in the timeline above.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="notes">
          <Card>
            <CardContent className="space-y-3 pt-4">
              <Input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Add internal note" />
              <Button>Save note</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
