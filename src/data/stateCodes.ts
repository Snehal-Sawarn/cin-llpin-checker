/**
 * Two-letter state/UT codes used in Indian CIN numbers (positions 7–8).
 *
 * Primary sources:
 *   - MCA ROC jurisdiction list: https://www.mca.gov.in/MinistryV2/registrarofcompanies.html
 *   - CS Pratik CIN format guide (ROC jurisdiction table):
 *     https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/
 *   - Live MCA CIN records verified via IndiaFilings, RegisterKaro, Zaubacorp
 *
 * Verification notes per code:
 *
 *   CT  Chhattisgarh — MCA uses CT, not CG.
 *       Confirmed by real CINs: U74999CT2016SGC007539 (ROC Bilaspur),
 *       U14299CT2003PTC001360, U73200CT2016PTC007611, U27205CT2009PLC007869.
 *
 *   CH  Chandigarh — MCA uses CH (also covers Punjab and Haryana companies
 *       under ROC-Chandigarh).
 *       Confirmed: U74900CH2011PTC033019, U67200CH2016PLC041263.
 *
 *   TG  Telangana (current code) — MCA changed Telangana CINs from "AP" to
 *       "TG" after the 2014 state bifurcation (MCA notice archived at
 *       taxguru.in/company-law/mca-cin-companies-located-telangana-state).
 *       A further Telangana Government order in May 2024 directed that "TS"
 *       be replaced with "TG" across all official documents, and MCA updated
 *       master data accordingly (Taxscan, 2024).
 *       Confirmed by real CINs: U74999TG2010PTC071708, U24110TG1996PLC023377.
 *
 *   TS  Telangana (historical code) — Used between the 2014 bifurcation and
 *       the 2024 MCA bulk migration. The migration was not fully complete:
 *       live MCA records with "TS" still appear on MCA-mirror databases
 *       (e.g. U80900TS2011PTC174329, U74900TS1998PTC174406 on Zaubacorp).
 *       A format validator must accept "TS" to avoid rejecting valid older CINs.
 *
 *   UR  Uttarakhand (older code) — The MCA used "UR" for Uttarakhand
 *       companies registered under ROC-Kanpur before the dedicated
 *       ROC-Uttarakhand (Dehradun) was established in October 2018.
 *       Confirmed by real CINs: U01122UR1969SGC003228, U45203UR2008SGC032591,
 *       U15100UR2021OPC012294. These remain valid MCA records.
 *
 *   UT  Uttarakhand (current code) — Used for companies registered under the
 *       separate ROC-Uttarakhand (Dehradun) from October 2018 onwards.
 *       Confirmed: U90000UT2025PTC018379, U63111UT2025PTC019459,
 *       U49211UT2026SGC020729.
 *       Both UR and UT are valid MCA state codes for Uttarakhand CINs.
 *
 *   LA  Ladakh — Excluded. Ladakh became a UT in 2019, but no separate
 *       MCA ROC has been established. Companies with Ladakh addresses
 *       continue to file under ROC-J&K and retain "JK" in their CIN.
 *       No live MCA CIN with "LA" has been found; adding it would cause
 *       false-positive "valid" verdicts.
 *
 * All other codes are confirmed by the CS Pratik ROC jurisdiction table and
 * cross-checked against live MCA CIN records.
 */
export const STATE_CODES: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",         // ROC-Chandigarh (also covers Punjab and Haryana)
  CT: "Chhattisgarh",       // MCA uses CT; confirmed by ROC-Bilaspur CINs
  DD: "Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",  // Also used for Ladakh (no separate MCA ROC for Ladakh)
  KA: "Karnataka",
  KL: "Kerala",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OR: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TG: "Telangana",          // Current code; changed from AP after 2014 bifurcation
  TS: "Telangana",          // Historical code (2014–2024); live MCA records still exist
  TN: "Tamil Nadu",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UR: "Uttarakhand",        // Pre-2018 code (ROC-Kanpur era); real CINs exist
  UT: "Uttarakhand",        // Post-2018 code (ROC-Uttarakhand, Dehradun)
  WB: "West Bengal",
};
