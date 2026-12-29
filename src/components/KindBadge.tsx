import type { IdentifierKind } from "../lib/types";

interface Props {
  kind: IdentifierKind;
}

const styles: Record<IdentifierKind, string> = {
  CIN: "bg-blue-100 text-blue-800 border-blue-200",
  LLPIN: "bg-violet-100 text-violet-800 border-violet-200",
  unknown: "bg-zinc-100 text-zinc-600 border-zinc-200",
};

const labels: Record<IdentifierKind, string> = {
  CIN: "Company (CIN)",
  LLPIN: "LLP (LLPIN)",
  unknown: "Unknown",
};

export function KindBadge({ kind }: Props) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold border ${styles[kind]}`}
    >
      {labels[kind]}
    </span>
  );
}
