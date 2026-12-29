import type { LLPINDetails, ValidationStatus } from "./types";

/**
 * LLPIN structure (7 characters):
 *   Positions 1-3 : Three uppercase alphabetic characters
 *   Position 4    : Hyphen separator
 *   Positions 5-8 : Four-digit numeric sequence
 *
 * Example: AAB-1234
 *
 * The LLPIN is a sequential identifier. It does not encode state, year,
 * or industry information the way a CIN does.
 */

const LLPIN_REGEX = /^[A-Z]{3}-[0-9]{4}$/;

export interface LLPINParseResult {
  status: ValidationStatus;
  errors: string[];
  details?: LLPINDetails;
}

export function parseLLPIN(value: string): LLPINParseResult {
  if (value.length !== 8) {
    // Special case: 7 chars shaped like AAA9999 — hyphen is missing.
    if (value.length === 7 && /^[A-Z]{3}[0-9]{4}$/.test(value)) {
      return {
        status: "invalid",
        errors: [
          `LLPIN is missing the hyphen separator. Expected format AAA-0000 (e.g. ${value.slice(0, 3)}-${value.slice(3)}).`,
        ],
      };
    }
    return {
      status: "invalid",
      errors: [
        `LLPIN must be 8 characters in the format AAA-0000 (got ${value.length} characters).`,
      ],
    };
  }

  if (!LLPIN_REGEX.test(value)) {
    const errors: string[] = [];

    const prefix = value.slice(0, 3);
    const separator = value[3];
    const sequence = value.slice(4, 8);

    if (!/^[A-Z]{3}$/.test(prefix)) {
      errors.push(
        `First 3 characters must be uppercase letters; got "${prefix}".`
      );
    }

    if (separator !== "-") {
      errors.push(
        `4th character must be a hyphen "-"; got "${separator}".`
      );
    }

    if (!/^[0-9]{4}$/.test(sequence)) {
      errors.push(
        `Last 4 characters must be digits; got "${sequence}".`
      );
    }

    return { status: "invalid", errors };
  }

  return {
    status: "valid",
    errors: [],
    details: {
      prefix: value.slice(0, 3),
      sequence: value.slice(4, 8),
    },
  };
}
