/**
 * Three-letter company type codes used in Indian CIN numbers (positions 13–15).
 *
 * Primary sources:
 *   - TaxGuru CIN explainer (confirmed against MCA usage):
 *     https://taxguru.in/company-law/understanding-corporate-identification-number-cin.html
 *   - InstaFinancials CIN structure guide:
 *     https://blog.instafinancials.com/2018/07/06/all-about-cin-and-its-structure/
 *   - CS Pratik CIN format guide:
 *     https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/
 *
 * All 11 codes from the TaxGuru/MCA source are present. OPC (One Person
 * Company) is additionally confirmed by the Companies Act, 2013 and
 * widespread MCA CIN examples.
 *
 * Codes not currently seen in MCA CIN records but documented:
 *   GAP, GAT — General Associations; rarely registered but listed in MCA docs.
 *   ULL, ULT — Unlimited liability variants; exist for legacy companies.
 */
export const COMPANY_TYPES: Record<string, string> = {
  FLC: "Financial Lease Company (Public Limited)",
  FTC: "Subsidiary of a Foreign Company (Private Limited)",
  GAP: "General Association (Public)",
  GAT: "General Association (Private)",
  GOI: "Government of India Company",
  NPL: "Section 8 / Not-for-Profit Company",
  OPC: "One Person Company",
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  SGC: "State Government Company",
  ULL: "Public Limited Company (Unlimited Liability)",
  ULT: "Private Limited Company (Unlimited Liability)",
};
