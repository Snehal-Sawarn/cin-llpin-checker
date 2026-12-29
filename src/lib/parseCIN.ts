import { STATE_CODES } from "../data/stateCodes";
import { COMPANY_TYPES } from "../data/companyTypes";
import type { CINDetails, ValidationStatus } from "./types";

/**
 * CIN structure (21 characters):
 *   Position 1     : Listing status          – 1 alpha   (L or U)
 *   Positions 2-6  : NIC industry code       – 5 numeric
 *   Positions 7-8  : State/UT code           – 2 alpha
 *   Positions 9-12 : Year of incorporation   – 4 numeric
 *   Positions 13-15: Company type code       – 3 alpha
 *   Positions 16-21: ROC registration number – 6 numeric
 */

const CIN_REGEX = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/;

const CURRENT_YEAR = new Date().getFullYear();

export interface CINParseResult {
  status: ValidationStatus;
  errors: string[];
  details?: CINDetails;
}

export function parseCIN(value: string): CINParseResult {
  const errors: string[] = [];

  if (value.length !== 21) {
    errors.push(
      `Length must be 21 characters (got ${value.length}).`
    );
    return { status: "invalid", errors };
  }

  if (!CIN_REGEX.test(value)) {
    // Provide field-level errors rather than a generic regex failure.
    const listingChar = value[0];
    if (listingChar !== "L" && listingChar !== "U") {
      errors.push(
        `First character must be "L" (listed) or "U" (unlisted); got "${listingChar}".`
      );
    }

    const nicPart = value.slice(1, 6);
    if (!/^[0-9]{5}$/.test(nicPart)) {
      errors.push(
        `Positions 2-6 must be a 5-digit NIC code; got "${nicPart}".`
      );
    }

    const statePart = value.slice(6, 8);
    if (!/^[A-Z]{2}$/.test(statePart)) {
      errors.push(
        `Positions 7-8 must be a 2-letter state code; got "${statePart}".`
      );
    }

    const yearPart = value.slice(8, 12);
    if (!/^[0-9]{4}$/.test(yearPart)) {
      errors.push(
        `Positions 9-12 must be a 4-digit year; got "${yearPart}".`
      );
    }

    const typePart = value.slice(12, 15);
    if (!/^[A-Z]{3}$/.test(typePart)) {
      errors.push(
        `Positions 13-15 must be a 3-letter company type code; got "${typePart}".`
      );
    }

    const regPart = value.slice(15, 21);
    if (!/^[0-9]{6}$/.test(regPart)) {
      errors.push(
        `Positions 16-21 must be a 6-digit registration number; got "${regPart}".`
      );
    }

    return { status: "invalid", errors };
  }

  // Structural format is valid – now validate the encoded values.
  const listingStatus = value[0] === "L" ? "Listed" : "Unlisted";
  const nicCode = value.slice(1, 6);
  const stateCode = value.slice(6, 8);
  const yearStr = value.slice(8, 12);
  const companyTypeCode = value.slice(12, 15);
  const registrationNumber = value.slice(15, 21);

  const year = parseInt(yearStr, 10);
  if (year < 1800 || year > CURRENT_YEAR) {
    errors.push(
      `Year of incorporation "${yearStr}" is outside the plausible range (1800-${CURRENT_YEAR}).`
    );
  }

  const stateName = STATE_CODES[stateCode] ?? null;
  if (stateName === null) {
    errors.push(
      `State code "${stateCode}" is not a recognised MCA state/UT code.`
    );
  }

  const companyTypeName = COMPANY_TYPES[companyTypeCode] ?? null;
  if (companyTypeName === null) {
    errors.push(
      `Company type code "${companyTypeCode}" is not a recognised MCA company type.`
    );
  }

  if (errors.length > 0) {
    // Format is structurally valid but contains unrecognised encoded values.
    return {
      status: "invalid",
      errors,
      details: {
        listingStatus,
        nicCode,
        stateCode,
        stateName,
        yearOfIncorporation: yearStr,
        companyTypeCode,
        companyTypeName,
        registrationNumber,
      },
    };
  }

  return {
    status: "valid",
    errors: [],
    details: {
      listingStatus,
      nicCode,
      stateCode,
      stateName,
      yearOfIncorporation: yearStr,
      companyTypeCode,
      companyTypeName,
      registrationNumber,
    },
  };
}
