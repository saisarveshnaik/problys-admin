import { AdminDataTable } from "@/components/admin/admin-data-table";

type ActivityRow = {
  type: string;
  detail: string;
  at: string;
};

type RecentActivityTableProps = {
  rows: ActivityRow[];
};

export function RecentActivityTable({ rows }: RecentActivityTableProps) {
  return (
    <AdminDataTable
      columns={[
        {
          key: "type",
          label: "Type",
          sortable: true,
          className: "min-w-[88px]",
          render: (row) => <span className="break-words">{row.type}</span>
        },
        {
          key: "detail",
          label: "Detail",
          sortable: true,
          className: "min-w-[220px]",
          render: (row) => <span className="break-words">{row.detail}</span>
        },
        {
          key: "at",
          label: "Timestamp",
          sortable: true,
          className: "min-w-[130px]",
          render: (row) => <span className="break-words">{row.at}</span>
        }
      ]}
      rows={rows}
      rowKey={(row) => `${row.type}-${row.at}`}
      pageSize={5}
    />
  );
}
