import { useState } from "react";

export function FormatReference() {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-zinc-200 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-3.5 bg-zinc-50 hover:bg-zinc-100 transition-colors text-sm font-semibold text-zinc-700"
      >
        <span>Format reference</span>
        <svg
          className={`w-4 h-4 text-zinc-400 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <div className="px-5 py-4 bg-white border-t border-zinc-200 grid md:grid-cols-2 gap-6 text-sm">
          {/* CIN */}
          <div>
            <h3 className="font-semibold text-zinc-800 mb-2">
              CIN &mdash; Corporate Identification Number
            </h3>
            <p className="text-zinc-500 text-xs mb-3">
              21-character alphanumeric identifier issued by the Registrar of
              Companies (ROC) under the Ministry of Corporate Affairs (MCA).
            </p>
            <div className="font-mono text-xs bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2.5 mb-3 text-zinc-700 tracking-wide">
              <span className="text-blue-700 font-bold">L</span>
              <span className="text-orange-600 font-bold">74900</span>
              <span className="text-emerald-700 font-bold">DL</span>
              <span className="text-purple-700 font-bold">2015</span>
              <span className="text-red-600 font-bold">PTC</span>
              <span className="text-zinc-500 font-bold">282029</span>
            </div>
            <table className="w-full text-xs border-collapse">
              <tbody>
                {[
                  ["1", "1", "blue", "Listing status", "L = Listed, U = Unlisted"],
                  ["2–6", "5", "orange", "NIC industry code", "5-digit National Industrial Classification code"],
                  ["7–8", "2", "emerald", "State/UT code", "2-letter ROC state code (e.g. DL = Delhi)"],
                  ["9–12", "4", "purple", "Year of incorporation", "4-digit year"],
                  ["13–15", "3", "red", "Company type", "PTC = Private Ltd, PLC = Public Ltd, etc."],
                  ["16–21", "6", "zinc", "ROC registration no.", "6-digit sequential number"],
                ].map(([pos, len, color, name, desc]) => (
                  <tr key={pos} className="border-b border-zinc-100 last:border-0">
                    <td className={`pr-2 py-1 font-mono font-bold text-${color}-700 w-12`}>
                      {pos}
                    </td>
                    <td className="pr-3 py-1 text-zinc-500 w-6">{len}c</td>
                    <td className="pr-3 py-1 font-medium text-zinc-700 w-32">{name}</td>
                    <td className="py-1 text-zinc-500">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* LLPIN */}
          <div>
            <h3 className="font-semibold text-zinc-800 mb-2">
              LLPIN &mdash; LLP Identification Number
            </h3>
            <p className="text-zinc-500 text-xs mb-3">
              8-character identifier assigned to Limited Liability Partnerships
              (LLPs) registered under the LLP Act, 2008. It is a sequential
              number and does not encode state, year or industry.
            </p>
            <div className="font-mono text-xs bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2.5 mb-3 text-zinc-700 tracking-wide">
              <span className="text-violet-700 font-bold">AAB</span>
              <span className="text-zinc-500 font-bold">-</span>
              <span className="text-zinc-600 font-bold">1234</span>
            </div>
            <table className="w-full text-xs border-collapse">
              <tbody>
                {[
                  ["1–3", "3", "violet", "Alphabetic prefix", "Three uppercase letters (AAA–ZZZ)"],
                  ["4", "1", "zinc", "Separator", "Hyphen '-'"],
                  ["5–8", "4", "zinc", "Numeric sequence", "4-digit sequential number (0000–9999)"],
                ].map(([pos, len, color, name, desc]) => (
                  <tr key={pos} className="border-b border-zinc-100 last:border-0">
                    <td className={`pr-2 py-1 font-mono font-bold text-${color}-700 w-12`}>
                      {pos}
                    </td>
                    <td className="pr-3 py-1 text-zinc-500 w-6">{len}c</td>
                    <td className="pr-3 py-1 font-medium text-zinc-700 w-32">{name}</td>
                    <td className="py-1 text-zinc-500">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-zinc-400 mt-3 italic">
              Note: This tool performs structural validation only. It does not
              verify that an identifier exists in the MCA registry.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
