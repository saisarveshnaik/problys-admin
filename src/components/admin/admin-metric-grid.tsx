import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/admin/status-badge";
import type { AdminMetric } from "@/types/admin";

type AdminMetricGridProps = {
  metrics: AdminMetric[];
  valueSizeClassName?: string;
};

export function AdminMetricGrid({ metrics, valueSizeClassName = "text-[30px]" }: AdminMetricGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.label}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground">{metric.label}</CardTitle>
              {metric.status ? <StatusBadge status={metric.status} /> : null}
            </div>
          </CardHeader>
          <CardContent className="space-y-1.5">
            <p className={`${valueSizeClassName} font-semibold leading-none tracking-[-0.02em]`}>{metric.value}</p>
            {metric.hint ? <p className="text-xs leading-5 text-muted-foreground">{metric.hint}</p> : null}
            {metric.trend ? <p className="text-xs font-medium text-foreground">{metric.trend}</p> : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
