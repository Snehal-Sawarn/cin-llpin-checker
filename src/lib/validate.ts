import { parseCIN } from "./parseCIN";
import { parseLLPIN } from "./parseLLPIN";
import type { IdentifierKind, ValidationResult } from "./types";

/**
 * Detect whether the input looks like a CIN, LLPIN, or neither.
 *
 * Rules applied to the normalised (trimmed, uppercased) value:
 *  - Length 21                        → attempt as CIN
 *  - Starts with 3 letters + hyphen   → attempt as LLPIN (catches AAA-NNN,
 *                                       AAA-NNNN, AAA-NNNNN, etc. so the
 *                                       LLPIN parser can report the precise
 *                                       field error rather than a length hint)
 *  - Length 7 starting with 3 letters → likely LLPIN missing its hyphen;
 *                                       route to LLPIN parser for a specific
 *                                       error rather than a generic length hint
 *  - Length 8                         → attempt as LLPIN
 *  - Otherwise                        → unknown
 */
function detectKind(value: string): IdentifierKind {
  if (value.length === 21) return "CIN";
  if (/^[A-Z]{3}-/.test(value)) return "LLPIN";
  if (value.length === 7 && /^[A-Z]{3}/.test(value)) return "LLPIN";
  if (value.length === 8) return "LLPIN";
  return "unknown";
}

export function validateIdentifier(
  raw: string,
  seen: Set<string>
): ValidationResult {
  const original = raw;
  const normalized = raw.trim().toUpperCase();

  const isDuplicate = seen.has(normalized);
  seen.add(normalized);

  if (normalized === "") {
    return {
      original,
      normalized,
      kind: "unknown",
      status: "invalid",
      errors: ["Entry is empty."],
      isDuplicate: false,
    };
  }

  const kind = detectKind(normalized);

  if (kind === "CIN") {
    const result = parseCIN(normalized);
    return {
      original,
      normalized,
      kind,
      status: result.status,
      errors: result.errors,
      cinDetails: result.details,
      isDuplicate,
    };
  }

  if (kind === "LLPIN") {
    const result = parseLLPIN(normalized);
    return {
      original,
      normalized,
      kind,
      status: result.status,
      errors: result.errors,
      llpinDetails: result.details,
      isDuplicate,
    };
  }

  // Unknown: give a helpful length-based hint.
  const len = normalized.length;
  const hint =
    len < 7
      ? "Too short. A CIN is 21 characters; an LLPIN is 8 characters (e.g. AAB-1234)."
      : len > 21
      ? "Too long. A CIN is 21 characters; an LLPIN is 8 characters (e.g. AAB-1234)."
      : `Could not identify as a CIN (21 chars) or LLPIN (8 chars, format AAA-0000). Got ${len} characters.`;

  return {
    original,
    normalized,
    kind: "unknown",
    status: "invalid",
    errors: [hint],
    isDuplicate,
  };
}

export function validateAll(input: string): ValidationResult[] {
  const lines = input.split("\n");
  const seen = new Set<string>();
  const results: ValidationResult[] = [];

  for (const line of lines) {
    if (line.trim() === "") continue;
    results.push(validateIdentifier(line, seen));
  }

  return results;
}
