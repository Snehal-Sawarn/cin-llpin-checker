import { useState, useRef, useCallback } from "react";
import { SAMPLE_IDENTIFIERS } from "../data/samples";

interface Props {
  onValidate: (input: string) => void;
}

export function InputPanel({ onValidate }: Props) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleValidate = useCallback(() => {
    onValidate(value);
  }, [value, onValidate]);

  const handleLoadSamples = useCallback(() => {
    setValue(SAMPLE_IDENTIFIERS);
    textareaRef.current?.focus();
  }, []);

  const handleClear = useCallback(() => {
    setValue("");
    textareaRef.current?.focus();
  }, []);

  const lineCount = value.split("\n").filter((l) => l.trim() !== "").length;

  return (
    <div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <label
            htmlFor="identifier-input"
            className="block text-sm font-semibold text-zinc-800"
          >
            Enter identifiers
          </label>
          <p className="text-xs text-zinc-500 mt-0.5">
            One CIN or LLPIN per line. Leading/trailing spaces and lowercase
            letters are handled automatically.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleLoadSamples}
            className="text-xs px-3 py-1.5 rounded-md border border-zinc-300 text-zinc-600 hover:bg-zinc-50 hover:border-zinc-400 transition-colors"
          >
            Load samples
          </button>
          {value.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="text-xs px-3 py-1.5 rounded-md border border-zinc-300 text-zinc-500 hover:bg-zinc-50 hover:border-zinc-400 transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <textarea
        id="identifier-input"
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
            handleValidate();
          }
        }}
        placeholder={
          "L17110KA2010PLC096843\nU74900DL2015PTC282029\nAAB-1234"
        }
        rows={8}
        spellCheck={false}
        className="w-full font-mono text-sm text-zinc-800 placeholder-zinc-300 bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
      />

      <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
        <span className="text-xs text-zinc-400">
          {lineCount > 0
            ? `${lineCount} non-empty ${lineCount === 1 ? "entry" : "entries"} · Ctrl+Enter to validate`
            : "Ctrl+Enter to validate"}
        </span>

        <button
          type="button"
          disabled={lineCount === 0}
          onClick={handleValidate}
          className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold shadow-sm hover:bg-blue-700 active:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Validate
        </button>
      </div>
    </div>
  );
}
