/**
 * Sample identifiers for quick testing.
 * Structurally valid examples; they do not necessarily correspond to real
 * registered entities except where a real CIN is noted.
 */
export const SAMPLE_IDENTIFIERS = [
  // Listed public limited company – Karnataka – 2010
  "L17110KA2010PLC096843",
  // Unlisted private limited company – Delhi – 2015
  "U74900DL2015PTC282029",
  // Unlisted private limited company – Maharashtra – 2000
  "U74999MH2000PTC123456",
  // Section 8 / not-for-profit – Tamil Nadu – 1990
  "U85300TN1990NPL001234",
  // Listed public limited company – West Bengal – 1947
  "L65191WB1947PLC003765",
  // Chhattisgarh (CT) – state government company – real MCA CIN
  "U74999CT2016SGC007539",
  // Uttarakhand old code (UR) – real MCA CIN (pre-2018 ROC-Kanpur era)
  "U45203UR2008SGC032591",
  // Uttarakhand current code (UT)
  "U90000UT2025PTC018379",
  // Telangana (TG)
  "U74900TG2015PTC282029",
  // Valid LLPIN
  "AAB-1234",
  // Valid LLPIN
  "ZZZ-9999",
  // Invalid – wrong length
  "U74900DL2015PTC28",
  // Invalid – bad listing status char
  "X74900DL2015PTC282029",
  // Invalid – non-numeric NIC code
  "UABCDEDL2015PTC282029",
  // Invalid – unknown state code
  "U74900XX2015PTC282029",
  // Invalid LLPIN – missing hyphen (routes to LLPIN parser, gives specific error)
  "AAB1234",
].join("\n");
