import { useState, useCallback } from "react";
import { InputPanel } from "./components/InputPanel";
import { ResultsTable } from "./components/ResultsTable";
import { FormatReference } from "./components/FormatReference";
import { validateAll } from "./lib/validate";
import type { ValidationResult } from "./lib/types";

export function App() {
  const [results, setResults] = useState<ValidationResult[] | null>(null);

  const handleValidate = useCallback((input: string) => {
    const parsed = validateAll(input);
    setResults(parsed);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 p-2 bg-blue-600 rounded-lg shrink-0">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-zinc-900 leading-tight">
                CIN &amp; LLPIN Checker
              </h1>
              <p className="text-sm text-zinc-500 mt-0.5">
                Validate Indian company (CIN) and LLP (LLPIN) identification
                numbers. Structural format validation only &mdash; no MCA
                registry lookup.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <InputPanel onValidate={handleValidate} />

        <FormatReference />

        {/* Results */}
        {results === null && (
          <div className="text-center py-14 text-zinc-400">
            <svg
              className="w-10 h-10 mx-auto mb-3 opacity-40"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
            <p className="text-sm">
              Enter identifiers above and click <strong>Validate</strong> to see
              results.
            </p>
          </div>
        )}

        {results !== null && results.length === 0 && (
          <div className="text-center py-14 text-zinc-400">
            <p className="text-sm">
              No non-empty entries found. Enter at least one identifier.
            </p>
          </div>
        )}

        {results !== null && results.length > 0 && (
          <div>
            <h2 className="text-base font-semibold text-zinc-800 mb-3">
              Results
            </h2>
            <ResultsTable results={results} />
          </div>
        )}
      </main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-6 pb-10 pt-4">
        <p className="text-xs text-zinc-400 text-center">
          Format rules based on MCA documentation. This tool validates
          structure only and makes no claim about whether an identifier exists
          in the MCA registry.
        </p>
      </footer>
    </div>
  );
}
