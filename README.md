# CIN & LLPIN Checker

A client-side web application for validating Indian company and LLP identification numbers. Paste any number of CINs or LLPINs, one per line, and the tool instantly decodes each field and reports every format error it finds.

**This tool performs structural and format validation only. It does not query the MCA registry and cannot confirm whether an identifier belongs to a registered, active, or struck-off entity.**

---

## Features

- Validate CINs (Corporate Identification Numbers) and LLPINs (LLP Identification Numbers) in a single batch
- Decode every encoded field in a CIN: listing status, NIC industry code, state/UT, year of incorporation, company type, and ROC registration number
- Field-level error messages that identify the exact position and nature of each format violation
- Accepts lowercase input and strips leading/trailing spaces automatically; shows a "Normalised:" hint when input was transformed
- Flags duplicate entries within the same batch with an amber badge
- Collapsible format-reference panel showing the structure of both identifier types
- Pre-loaded sample identifiers covering valid and invalid cases
- No backend, no API keys, no network requests — runs entirely in the browser

---

## Identifier formats

### CIN — Corporate Identification Number

A 21-character alphanumeric code issued by the Registrar of Companies (ROC) under the Ministry of Corporate Affairs (MCA).

```
L  17110  KA  2010  PLC  096843
│  │      │   │     │    └─ ROC registration number   (positions 16–21, 6 digits)
│  │      │   │     └────── Company type code         (positions 13–15, 3 letters)
│  │      │   └──────────── Year of incorporation     (positions  9–12, 4 digits)
│  │      └────────────────State/UT code              (positions  7– 8, 2 letters)
│  └───────────────────────NIC industry code          (positions  2– 6, 5 digits)
└──────────────────────────Listing status             (position      1, L or U)
```

| Position | Length | Content |
|---|---|---|
| 1 | 1 | Listing status: `L` = listed on a recognised exchange, `U` = unlisted |
| 2–6 | 5 | NIC 2008 industry classification code (5 digits) |
| 7–8 | 2 | State/UT code assigned by MCA (e.g. `DL`, `MH`, `KA`) |
| 9–12 | 4 | Year of incorporation |
| 13–15 | 3 | Company type code (e.g. `PTC`, `PLC`, `OPC`) |
| 16–21 | 6 | Sequential ROC registration number |

### LLPIN — LLP Identification Number

An 8-character identifier issued to Limited Liability Partnerships under the LLP Act, 2008. It is a purely sequential number and does not encode state, industry, or year.

```
AAB-1234
│   └─ 4-digit numeric sequence  (positions 5–8)
│
├─ Hyphen separator              (position  4)
│
└─ 3-letter alphabetic prefix    (positions 1–3)
```

---

## Validation rules

### CIN

1. Total length must be exactly 21 characters.
2. Position 1 must be `L` or `U`.
3. Positions 2–6 must be five decimal digits.
4. Positions 7–8 must be two uppercase letters and must match a known MCA state/UT code.
5. Positions 9–12 must be four decimal digits forming a year between 1800 and the current year.
6. Positions 13–15 must be three uppercase letters and must match a known MCA company type code.
7. Positions 16–21 must be six decimal digits.

When the character-class checks pass but a state or company-type code is unrecognised, the row is marked invalid and the specific unrecognised code is reported. All fields that could be decoded are still shown.

### LLPIN

1. Total length must be exactly 8 characters.
2. Positions 1–3 must be uppercase letters.
3. Position 4 must be a hyphen (`-`).
4. Positions 5–8 must be four decimal digits.
5. A 7-character input shaped like `AAA9999` (three letters, four digits, no hyphen) is recognised as a likely LLPIN with a missing separator and reported as such rather than treated as an unknown identifier.

### Input handling

- Each non-empty line is validated independently.
- Blank lines are silently skipped.
- Input is trimmed and uppercased before validation; the original entry is always shown.
- Duplicate normalised values within a batch are tagged with a "Duplicate" label. They are still validated and displayed in full.

---

## State/UT codes recognised

The following MCA codes are accepted in CIN positions 7–8. Historical codes that still appear in live MCA records are included alongside current codes.

| Code | State / UT | Notes |
|---|---|---|
| `AN` | Andaman and Nicobar Islands | |
| `AP` | Andhra Pradesh | |
| `AR` | Arunachal Pradesh | |
| `AS` | Assam | |
| `BR` | Bihar | |
| `CH` | Chandigarh | ROC-Chandigarh also covers Punjab and Haryana |
| `CT` | Chhattisgarh | MCA code is `CT`; `CG` is not used |
| `DD` | Daman and Diu | |
| `DL` | Delhi | |
| `DN` | Dadra and Nagar Haveli | |
| `GA` | Goa | |
| `GJ` | Gujarat | |
| `HP` | Himachal Pradesh | |
| `HR` | Haryana | |
| `JH` | Jharkhand | |
| `JK` | Jammu and Kashmir | Also used for Ladakh (no separate MCA ROC for Ladakh) |
| `KA` | Karnataka | |
| `KL` | Kerala | |
| `LD` | Lakshadweep | |
| `MH` | Maharashtra | |
| `ML` | Meghalaya | |
| `MN` | Manipur | |
| `MP` | Madhya Pradesh | |
| `MZ` | Mizoram | |
| `NL` | Nagaland | |
| `OR` | Odisha | |
| `PB` | Punjab | |
| `PY` | Puducherry | |
| `RJ` | Rajasthan | |
| `SK` | Sikkim | |
| `TG` | Telangana | Current code; changed from `AP` after 2014 bifurcation |
| `TS` | Telangana | Historical code (2014–2024); live MCA records still carry this |
| `TN` | Tamil Nadu | |
| `TR` | Tripura | |
| `UP` | Uttar Pradesh | |
| `UR` | Uttarakhand | Pre-October 2018, when Uttarakhand shared ROC-Kanpur with UP |
| `UT` | Uttarakhand | Post-October 2018, under the dedicated ROC-Uttarakhand (Dehradun) |
| `WB` | West Bengal | |

---

## Company type codes recognised

| Code | Company type |
|---|---|
| `FLC` | Financial Lease Company (Public Limited) |
| `FTC` | Subsidiary of a Foreign Company (Private Limited) |
| `GAP` | General Association (Public) |
| `GAT` | General Association (Private) |
| `GOI` | Government of India Company |
| `NPL` | Section 8 / Not-for-Profit Company |
| `OPC` | One Person Company |
| `PLC` | Public Limited Company |
| `PTC` | Private Limited Company |
| `SGC` | State Government Company |
| `ULL` | Public Limited Company (Unlimited Liability) |
| `ULT` | Private Limited Company (Unlimited Liability) |

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript 7 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 (via `@tailwindcss/vite`) |

No backend, database, authentication, or external API is used.

---

## Folder structure

```
cin-llpin-checker/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── package.json
├── README.md
├── ai-chats/
│   └── kiro-development.md   Full AI session log for this project
└── src/
    ├── main.tsx              Entry point
    ├── index.css             Tailwind CSS import
    ├── vite-env.d.ts         Vite client type declarations (CSS/asset imports)
    ├── App.tsx               Root component; holds results state
    ├── data/
    │   ├── companyTypes.ts   12 company type code → label mappings
    │   ├── stateCodes.ts     37 state/UT code → name mappings
    │   └── samples.ts        Pre-built sample identifiers
    ├── lib/
    │   ├── types.ts          Shared TypeScript interfaces
    │   ├── parseCIN.ts       CIN field extraction and validation
    │   ├── parseLLPIN.ts     LLPIN format validation
    │   └── validate.ts       Kind detection, batch orchestration, dedup
    └── components/
        ├── InputPanel.tsx    Textarea, Load samples, Clear, Validate button
        ├── FormatReference.tsx  Collapsible format guide
        ├── ResultsTable.tsx  Summary bar and table wrapper
        ├── ResultRow.tsx     Single result row
        ├── StatusBadge.tsx   Valid / Invalid pill
        └── KindBadge.tsx     Company (CIN) / LLP (LLPIN) pill
```

---

## Setup and running locally

**Prerequisites:** Node.js 20 or later (Node 18 reached end-of-life in April 2025; Vite 8 and TypeScript 7 require Node 20+).

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

```bash
# Production build (output goes to dist/)
npm run build

# Preview the production build locally
npm run preview
```

---

## Sample inputs

Click **Load samples** in the application to populate the input area automatically. The samples cover:

| Identifier | Expected result |
|---|---|
| `L17110KA2010PLC096843` | Valid CIN — listed PLC, Karnataka, 2010 |
| `U74900DL2015PTC282029` | Valid CIN — unlisted PTC, Delhi, 2015 |
| `U74999MH2000PTC123456` | Valid CIN — unlisted PTC, Maharashtra, 2000 |
| `U85300TN1990NPL001234` | Valid CIN — Section 8 company, Tamil Nadu, 1990 |
| `L65191WB1947PLC003765` | Valid CIN — listed PLC, West Bengal, 1947 |
| `U74999CT2016SGC007539` | Valid CIN — state government company, Chhattisgarh, 2016 (real MCA CIN) |
| `U45203UR2008SGC032591` | Valid CIN — Uttarakhand pre-2018 `UR` code (real MCA CIN) |
| `U90000UT2025PTC018379` | Valid CIN — Uttarakhand post-2018 `UT` code |
| `U74900TG2015PTC282029` | Valid CIN — Telangana `TG` code |
| `AAB-1234` | Valid LLPIN |
| `ZZZ-9999` | Valid LLPIN |
| `U74900DL2015PTC28` | Invalid — wrong length (17 characters) |
| `X74900DL2015PTC282029` | Invalid — listing status character is not `L` or `U` |
| `UABCDEDL2015PTC282029` | Invalid — NIC code contains letters |
| `U74900XX2015PTC282029` | Invalid — unrecognised state code `XX` |
| `AAB1234` | Invalid LLPIN — missing hyphen separator |

---

## Known limitations

- **No MCA registry lookup.** A structurally valid CIN or LLPIN may belong to a company that never existed, is struck off, or has since changed its CIN. This tool cannot detect any of those conditions.
- **NIC code content is not validated.** Positions 2–6 are checked to be five decimal digits, but the value is not looked up against the NIC 2008 classification. Any five-digit number will pass.
- **Year lower bound is 1800.** This is intentionally generous to avoid rejecting edge cases. The first Indian company law dates from 1850, so years below that are implausible but will not be flagged.
- **`TS` codes are accepted without a migration warning.** Some older Telangana CINs still carry `TS` in live MCA records despite a 2024 directive to migrate to `TG`. The validator accepts both without distinguishing them.
- **Ladakh uses `JK`.** Ladakh has no separate MCA ROC. Companies with Ladakh registered addresses continue to file under ROC-J&K and carry `JK` in their CIN. The code `LA` is not accepted.
- **No CSV export.** Results can be read and copied from the table but cannot be downloaded.
