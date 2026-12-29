import { StatusBadge } from "./StatusBadge";
import { KindBadge } from "./KindBadge";
import type { ValidationResult } from "../lib/types";

interface Props {
  result: ValidationResult;
  index: number;
}

function DetailCell({ label, value }: { label: string; value: string | null }) {
  return (
    <span className="block text-xs text-zinc-500">
      <span className="font-medium text-zinc-700">{label}:</span>{" "}
      {value ?? (
        <span className="italic text-zinc-400">Not encoded</span>
      )}
    </span>
  );
}

export function ResultRow({ result, index }: Props) {
  const isInvalid = result.status === "invalid";
  const rowBg = isInvalid
    ? "bg-red-50/40 hover:bg-red-50"
    : "bg-white hover:bg-zinc-50";

  const normalizedDisplay =
    result.normalized !== result.original
      ? result.normalized
      : null;

  return (
    <tr className={`${rowBg} border-b border-zinc-200 transition-colors`}>
      {/* Row number */}
      <td className="px-4 py-3 text-xs text-zinc-400 tabular-nums align-top w-10">
        {index + 1}
      </td>

      {/* Identifier */}
      <td className="px-4 py-3 align-top max-w-[260px]">
        <code className="block font-mono text-sm font-semibold text-zinc-800 whitespace-nowrap">
          {result.original.trim() || (
            <span className="italic text-zinc-400">(empty)</span>
          )}
        </code>
        {normalizedDisplay && (
          <span className="block text-xs text-zinc-400 mt-0.5">
            Normalised:{" "}
            <code className="font-mono">{normalizedDisplay}</code>
          </span>
        )}
        {result.isDuplicate && (
          <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-xs bg-amber-100 text-amber-700 border border-amber-200">
            Duplicate
          </span>
        )}
      </td>

      {/* Status */}
      <td className="px-4 py-3 align-top whitespace-nowrap">
        <StatusBadge status={result.status} />
      </td>

      {/* Kind */}
      <td className="px-4 py-3 align-top whitespace-nowrap">
        <KindBadge kind={result.kind} />
      </td>

      {/* Decoded details */}
      <td className="px-4 py-3 align-top min-w-[220px]">
        {result.status === "valid" && result.cinDetails && (
          <div className="space-y-0.5">
            <DetailCell
              label="Listing"
              value={result.cinDetails.listingStatus}
            />
            <DetailCell
              label="State/UT"
              value={
                result.cinDetails.stateName
                  ? `${result.cinDetails.stateName} (${result.cinDetails.stateCode})`
                  : null
              }
            />
            <DetailCell
              label="Incorporated"
              value={result.cinDetails.yearOfIncorporation}
            />
            <DetailCell
              label="Company type"
              value={
                result.cinDetails.companyTypeName
                  ? `${result.cinDetails.companyTypeName} (${result.cinDetails.companyTypeCode})`
                  : null
              }
            />
            <DetailCell
              label="NIC code"
              value={result.cinDetails.nicCode}
            />
            <DetailCell
              label="ROC reg. no."
              value={result.cinDetails.registrationNumber}
            />
          </div>
        )}

        {result.status === "valid" && result.llpinDetails && (
          <div className="space-y-0.5">
            <DetailCell label="Prefix" value={result.llpinDetails.prefix} />
            <DetailCell
              label="Sequence"
              value={result.llpinDetails.sequence}
            />
            <span className="block text-xs text-zinc-400 italic mt-1">
              LLPINs do not encode state, year or industry.
            </span>
          </div>
        )}

        {result.status === "invalid" && result.cinDetails && (
          <div className="space-y-0.5">
            {result.cinDetails.listingStatus && (
              <DetailCell
                label="Listing"
                value={result.cinDetails.listingStatus}
              />
            )}
            {result.cinDetails.stateName !== undefined && (
              <DetailCell
                label="State/UT"
                value={
                  result.cinDetails.stateName
                    ? `${result.cinDetails.stateName} (${result.cinDetails.stateCode})`
                    : `Unknown (${result.cinDetails.stateCode})`
                }
              />
            )}
            {result.cinDetails.yearOfIncorporation && (
              <DetailCell
                label="Incorporated"
                value={result.cinDetails.yearOfIncorporation}
              />
            )}
            {result.cinDetails.companyTypeCode && (
              <DetailCell
                label="Company type"
                value={
                  result.cinDetails.companyTypeName
                    ? `${result.cinDetails.companyTypeName} (${result.cinDetails.companyTypeCode})`
                    : `Unknown (${result.cinDetails.companyTypeCode})`
                }
              />
            )}
          </div>
        )}

        {result.status === "invalid" && result.errors.length > 0 && (
          <ul className="mt-1 space-y-0.5">
            {result.errors.map((err, i) => (
              <li
                key={i}
                className="text-xs text-red-700 flex gap-1 items-start"
              >
                <span className="mt-0.5 shrink-0 text-red-400">&#x2022;</span>
                {err}
              </li>
            ))}
          </ul>
        )}
      </td>
    </tr>
  );
}
