export type IdentifierKind = "CIN" | "LLPIN" | "unknown";

export type ValidationStatus = "valid" | "invalid";

export interface CINDetails {
  listingStatus: string;
  nicCode: string;
  stateCode: string;
  stateName: string | null;
  yearOfIncorporation: string;
  companyTypeCode: string;
  companyTypeName: string | null;
  registrationNumber: string;
}

export interface LLPINDetails {
  prefix: string;
  sequence: string;
}

export interface ValidationResult {
  original: string;
  normalized: string;
  kind: IdentifierKind;
  status: ValidationStatus;
  errors: string[];
  cinDetails?: CINDetails;
  llpinDetails?: LLPINDetails;
  isDuplicate: boolean;
}
