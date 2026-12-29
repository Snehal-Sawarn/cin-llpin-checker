import type { ValidationResult } from "../lib/types";
import { ResultRow } from "./ResultRow";

interface Props {
  results: ValidationResult[];
}

export function ResultsTable({ results }: Props) {
  const validCount = results.filter((r) => r.status === "valid").length;
  const invalidCount = results.length - validCount;

  return (
    <div>
      {/* Summary bar */}
      <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
        <span className="text-zinc-600">
          <strong className="text-zinc-800">{results.length}</strong>{" "}
          {results.length === 1 ? "entry" : "entries"} checked
        </span>
        {validCount > 0 && (
          <span className="flex items-center gap-1 text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            {validCount} valid
          </span>
        )}
        {invalidCount > 0 && (
          <span className="flex items-center gap-1 text-red-700">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            {invalidCount} invalid
          </span>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-zinc-200 shadow-sm">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200">
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide w-10">
                #
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide">
                Identifier
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide whitespace-nowrap">
                Status
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide whitespace-nowrap">
                Type
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wide">
                Details / Errors
              </th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, i) => (
              <ResultRow key={`${result.normalized}-${i}`} result={result} index={i} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
