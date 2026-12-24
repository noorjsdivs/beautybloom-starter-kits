import type { Order, Product } from "@beauty-bloom/sample-data";
import type { ReactNode } from "react";

const TONES = {
  green: "bg-ok-soft",
  blue: "bg-info-soft",
  cream: "bg-warn-soft",
  rose: "bg-accent-soft",
} as const;

export function Tile({
  label,
  value,
  note,
  tone,
}: {
  label: string;
  value: string | number;
  note: string;
  tone: keyof typeof TONES;
}) {
  return (
    <div className={`rounded-card p-5 ${TONES[tone]}`}>
      <p className="text-sm font-medium text-ink-2">{label}</p>
      <p className="mt-1 font-heading text-3xl font-bold tabular-nums">{value}</p>
      <p className="mt-1 text-sm text-ink-3">{note}</p>
    </div>
  );
}

export function PageTitle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-1 text-ink-3">{children}</p>
    </div>
  );
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6 rounded-card border border-line bg-surface p-5">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <div className="overflow-x-auto">{children}</div>
    </section>
  );
}

/** A plain table: the first column names the row, `right` lists the number columns. */
export function DataTable({
  head,
  rows,
  right = [],
}: {
  head: string[];
  rows: Array<{ key: string; cells: ReactNode[] }>;
  right?: number[];
}) {
  const side = (index: number) => (right.includes(index) ? "text-right tabular-nums" : "text-left");
  return (
    <table className="w-full min-w-xl text-sm">
      <thead>
        <tr className="border-b border-line text-ink-3">
          {head.map((label, index) => (
            <th key={label} scope="col" className={`px-2 py-2.5 font-medium ${side(index)}`}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ key, cells }) => (
          <tr key={key} className="border-b border-line last:border-0">
            {cells.map((cell, index) => (
              <td key={head[index]} className={`px-2 py-3 ${side(index)}`}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

type Status = Order["status"] | Order["paymentStatus"] | Product["approvalStatus"];
const GOOD: Status[] = ["approved", "delivered", "completed", "paid"];

export function StatusPill({ status }: { status: Status }) {
  const words = status === "cod_collected" ? "cash collected" : status.replaceAll("_", " ");
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${GOOD.includes(status) ? "bg-ok-soft text-ok" : "bg-warn-soft text-ink-2"}`}
    >
      {words.charAt(0).toUpperCase() + words.slice(1)}
    </span>
  );
}
