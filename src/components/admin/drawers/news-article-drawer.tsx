"use client";

import { AdminDetailDrawer } from "@/components/admin/admin-detail-drawer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { NewsRecord } from "@/types/entities";

type NewsArticleDrawerProps = {
  item: NewsRecord | null;
  onOpenChange: (open: boolean) => void;
};

export function NewsArticleDrawer({ item, onOpenChange }: NewsArticleDrawerProps) {
  return (
    <AdminDetailDrawer
      open={Boolean(item)}
      onOpenChange={onOpenChange}
      title={item?.question ?? "Article Drawer"}
      description="Article details and admin actions."
    >
      {item ? (
        <div className="space-y-5">
          {item.articles.map((article) => (
            <Card key={article.url}>
              <CardContent className="space-y-2.5 p-5 text-sm">
                <p className="break-words text-base font-medium">{article.title}</p>
                <p><span className="text-muted-foreground">Source:</span> {article.source}</p>
                <p className="break-words"><span className="text-muted-foreground">Description:</span> {article.description}</p>
                <p><span className="text-muted-foreground">Published Date:</span> {article.publishedDate}</p>
                <a href={article.url} className="break-all text-primary underline-offset-2 hover:underline" target="_blank" rel="noreferrer">
                  {article.url}
                </a>
              </CardContent>
            </Card>
          ))}
          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="outline">Refresh articles</Button>
            <Button variant="outline">Remove stale item</Button>
            <Button variant="outline">Open related market</Button>
            <Button variant="outline">Open related analysis</Button>
          </div>
        </div>
      ) : null}
    </AdminDetailDrawer>
  );
}
