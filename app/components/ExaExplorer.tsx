"use client";

import type {
  FormEvent,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useState } from "react";

type Tab = "instant" | "deep" | "contents";

type TabOption = {
  label: string;
  value: Tab;
};

type ExaResult = {
  id?: string;
  title?: string | null;
  url: string;
  publishedDate?: string;
  author?: string;
  highlights?: string[];
};

type InstantResponse = {
  results?: ExaResult[];
  requestId?: string;
  searchTime?: number;
};

type DeepResponse = {
  output?: {
    content?: string;
  };
  results?: ExaResult[];
  requestId?: string;
};

type ContentsResult = ExaResult & {
  text?: string;
};

type ContentsResponse = {
  results?: ContentsResult[];
  requestId?: string;
};

const categories = [
  { label: "All categories", value: "" },
  { label: "Company", value: "company" },
  { label: "Research paper", value: "research paper" },
  { label: "News", value: "news" },
  { label: "Personal site", value: "personal site" },
  { label: "Financial report", value: "financial report" },
  { label: "People", value: "people" },
];

const tabs = [
  { label: "Instant", value: "instant" },
  { label: "Deep", value: "deep" },
  { label: "Contents", value: "contents" },
] satisfies TabOption[];

const fieldClassName =
  "w-full rounded-[6px] border border-[var(--gray-200)] bg-white px-3 py-2 text-sm leading-6 text-[var(--gray-900)] outline-none transition-colors duration-150 placeholder:text-[var(--gray-400)] hover:border-[var(--gray-300)] focus:border-[#406EEC] focus:ring-0 disabled:cursor-not-allowed disabled:bg-[var(--gray-50)] disabled:text-[var(--gray-500)] disabled:opacity-70";

const labelClassName =
  "mb-2 block font-mono text-[12px] font-medium text-[var(--greige)]";

export function ExaExplorer() {
  const [activeTab, setActiveTab] = useState<Tab>("instant");
  const [instantQuery, setInstantQuery] = useState("Latest news on Nvidia");
  const [deepQuery, setDeepQuery] = useState("Latest news on Nvidia");
  const [contentsUrl, setContentsUrl] = useState("exa.ai");
  const [numResults, setNumResults] = useState(5);
  const [category, setCategory] = useState("");
  const [instantResponse, setInstantResponse] = useState<InstantResponse | null>(null);
  const [deepResponse, setDeepResponse] = useState<DeepResponse | null>(null);
  const [contentsResponse, setContentsResponse] = useState<ContentsResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitInstant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: instantQuery, numResults, category }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Search failed.");
      }

      setInstantResponse(payload);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Search failed.");
    } finally {
      setLoading(false);
    }
  }

  async function submitDeep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/deep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: deepQuery }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Deep search failed.");
      }

      setDeepResponse(payload);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Deep search failed.");
    } finally {
      setLoading(false);
    }
  }

  async function submitContents(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/contents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: contentsUrl }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Contents request failed.");
      }

      setContentsResponse(payload);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Contents request failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="grid gap-4 pb-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[420px_minmax(0,1fr)] lg:pb-4">
      <div className="rounded-[8px] border border-[var(--gray-200)] bg-white shadow-[0_18px_45px_rgba(17,17,17,0.06)] lg:h-full lg:min-h-0 lg:overflow-y-auto">
        <div className="border-b border-[var(--gray-200)] p-3">
          <Tabs disabled={loading} onChange={setActiveTab} options={tabs} value={activeTab} />
        </div>

        <div className="space-y-5 p-5">
          {activeTab === "instant" ? (
            <form className="space-y-5" onSubmit={submitInstant}>
              <label className="block">
                <span className={labelClassName}>Query</span>
                <TextArea
                  className="min-h-28 resize-y"
                  value={instantQuery}
                  onChange={(event) => setInstantQuery(event.target.value)}
                  placeholder="Search for anything on the web"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-[120px_minmax(0,1fr)]">
                <label className="block">
                  <span className={labelClassName}>Results</span>
                  <TextInput
                    min={1}
                    max={10}
                    type="number"
                    value={numResults}
                    onChange={(event) => setNumResults(Number(event.target.value))}
                  />
                </label>

                <label className="block">
                  <span className={labelClassName}>Category</span>
                  <SelectField
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                  >
                    {categories.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </SelectField>
                </label>
              </div>

              <SubmitButton loading={loading} loadingText="Searching...">
                Instant Search
              </SubmitButton>
            </form>
          ) : null}

          {activeTab === "deep" ? (
            <form className="space-y-5" onSubmit={submitDeep}>
              <label className="block">
                <span className={labelClassName}>Question</span>
                <TextArea
                  className="min-h-36 resize-y"
                  value={deepQuery}
                  onChange={(event) => setDeepQuery(event.target.value)}
                  placeholder="Ask Exa for a researched answer"
                />
              </label>

              <div className="rounded-[6px] border border-dashed border-[var(--gray-300)] bg-[var(--gray-50)] p-3 text-sm leading-6 text-[var(--greige)]">
                Output schema: <code className="font-mono text-[var(--charcoal)]">text</code>
              </div>

              <SubmitButton loading={loading} loadingText="Searching...">
                Deep Search
              </SubmitButton>
            </form>
          ) : null}

          {activeTab === "contents" ? (
            <form className="space-y-5" onSubmit={submitContents}>
              <label className="block">
                <span className={labelClassName}>URL</span>
                <TextInput
                  value={contentsUrl}
                  onChange={(event) => setContentsUrl(event.target.value)}
                  placeholder="exa.ai"
                />
              </label>

              <div className="rounded-[6px] border border-dashed border-[var(--gray-300)] bg-[var(--gray-50)] p-3 text-sm leading-6 text-[var(--greige)]">
                Text max characters:{" "}
                <code className="font-mono text-[var(--charcoal)]">20000</code>
              </div>

              <SubmitButton loading={loading} loadingText="Fetching...">
                Fetch Contents
              </SubmitButton>
            </form>
          ) : null}

          {error ? (
            <div className="rounded-[6px] border border-[var(--accent-red)]/20 bg-[#fff5f5] px-3 py-2.5 text-sm text-[var(--accent-red)]">
              {error}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex min-h-[34rem] flex-col rounded-[8px] border border-black bg-[var(--raven)] text-white shadow-[0_18px_45px_rgba(17,17,17,0.12)] lg:h-full lg:min-h-0 lg:overflow-hidden">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 p-5">
          <div>
            <p className="font-mono text-xs text-white/45">{responseModeLabel(activeTab)}</p>
            <h2 className="mt-1 font-serif text-[2rem] leading-none text-white">Results</h2>
          </div>
          <Badge variant="dark">Exa API</Badge>
        </div>

        <div className="p-5 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
          {activeTab === "instant" ? (
            <InstantResults response={instantResponse} />
          ) : null}
          {activeTab === "deep" ? (
            <DeepResults response={deepResponse} />
          ) : null}
          {activeTab === "contents" ? (
            <ContentsResults response={contentsResponse} />
          ) : null}
        </div>
      </div>
    </section>
  );
}

function responseModeLabel(tab: Tab) {
  if (tab === "instant") {
    return "Instant Search";
  }

  if (tab === "deep") {
    return "Deep Search";
  }

  return "Fetch Contents";
}

function Tabs({
  disabled = false,
  onChange,
  options,
  value,
}: {
  disabled?: boolean;
  onChange: (value: Tab) => void;
  options: TabOption[];
  value: Tab;
}) {
  return (
    <div
      className={`relative flex h-[34px] w-full items-center rounded-[6px] bg-[var(--gray-100)] p-1 ${
        disabled ? "pointer-events-none opacity-50" : ""
      }`}
    >
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <button
            className={`relative z-10 flex h-full flex-1 items-center justify-center rounded-[4px] px-3 text-sm font-medium transition-colors duration-150 ${
              isSelected
                ? "bg-white text-[var(--gray-900)] shadow-[0_1px_2px_0_rgba(0,0,0,0.12)]"
                : "text-[var(--gray-500)] hover:text-[var(--gray-700)]"
            }`}
            disabled={disabled}
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function TextInput({
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`${fieldClassName} ${className}`} {...props} />;
}

function SelectField({
  className = "",
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={`${fieldClassName} ${className}`} {...props} />;
}

function TextArea({
  className = "",
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${fieldClassName} ${className}`} {...props} />;
}

function Badge({
  children,
  className = "",
  variant = "default",
}: {
  children: ReactNode;
  className?: string;
  variant?: "default" | "dark";
}) {
  const variantClassName =
    variant === "dark"
      ? "border-white/10 bg-white/[0.08] text-white/70"
      : "border-[var(--brand-faint)] bg-[var(--brand-fainter)] text-[var(--brand-dark)]";

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-[4px] border px-3 py-1 font-mono text-xs font-medium transition-colors ${variantClassName} ${className}`}
    >
      {children}
    </span>
  );
}

function SubmitButton({
  children,
  loading,
  loadingText,
}: {
  children: ReactNode;
  loading: boolean;
  loadingText: string;
}) {
  return (
    <button
      className="w-full rounded-[6px] bg-[var(--brand-default)] px-4 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[var(--brand-dark)] disabled:cursor-not-allowed disabled:opacity-60"
      disabled={loading}
      type="submit"
    >
      {loading ? loadingText : children}
    </button>
  );
}

function InstantResults({ response }: { response: InstantResponse | null }) {
  if (!response) {
    return <EmptyState copy="Run an instant search to see links and highlights here." />;
  }

  return (
    <div className="space-y-3">
      <ResponseMeta requestId={response.requestId} searchTime={response.searchTime} />
      {response.results?.map((result) => (
        <article
          key={result.id ?? result.url}
          className="rounded-[6px] border border-white/10 bg-white/[0.06] p-4"
        >
          <a
            className="text-lg font-medium leading-snug text-white underline-offset-4 hover:underline"
            href={externalHref(result.url)}
            rel="noreferrer"
            target="_blank"
          >
            {result.title ?? result.url}
          </a>
          <ResultByline result={result} />
          {result.highlights?.length ? (
            <ul className="mt-4 space-y-2">
              {result.highlights.map((highlight) => (
                <li
                  className="rounded-[4px] border border-white/10 bg-black/20 px-3 py-2 text-sm leading-6 text-white/80"
                  key={highlight}
                >
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}

function DeepResults({ response }: { response: DeepResponse | null }) {
  if (!response) {
    return <EmptyState copy="Ask a deep question to see Exa's text output here." />;
  }

  return (
    <div className="space-y-5">
      <ResponseMeta requestId={response.requestId} />
      <div className="whitespace-pre-wrap rounded-[6px] border border-white/10 bg-white/[0.06] p-4 text-base leading-8 text-white/85">
        {response.output?.content ?? "No text output returned."}
      </div>

      {response.results?.length ? (
        <div>
          <p className="mb-3 font-mono text-xs text-white/45">Sources</p>
          <div className="space-y-2">
            {response.results.slice(0, 5).map((result) => (
              <a
                className="block rounded-[4px] border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-white/75 transition hover:bg-white/[0.08] hover:text-white"
                href={externalHref(result.url)}
                key={result.id ?? result.url}
                rel="noreferrer"
                target="_blank"
              >
                {result.title ?? result.url}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ContentsResults({ response }: { response: ContentsResponse | null }) {
  if (!response) {
    return <EmptyState copy="Fetch a URL to see clean text here." />;
  }

  return (
    <div className="space-y-3">
      <ResponseMeta requestId={response.requestId} />
      {response.results?.map((result) => (
        <article
          key={result.id ?? result.url}
          className="rounded-[6px] border border-white/10 bg-white/[0.06] p-4"
        >
          <a
            className="text-lg font-medium leading-snug text-white underline-offset-4 hover:underline"
            href={externalHref(result.url)}
            rel="noreferrer"
            target="_blank"
          >
            {result.title ?? result.url}
          </a>
          <ResultByline result={result} />
          <pre className="mt-4 max-h-[28rem] overflow-auto whitespace-pre-wrap rounded-[4px] border border-white/10 bg-black/20 p-3 font-mono text-xs leading-5 text-white/80">
            {result.text ?? "No text returned."}
          </pre>
        </article>
      ))}
    </div>
  );
}

function ResponseMeta({
  requestId,
  searchTime,
}: {
  requestId?: string;
  searchTime?: number;
}) {
  if (!requestId && searchTime == null) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 font-mono text-xs text-white/45">
      {searchTime != null ? <span>{searchTime.toFixed(2)}ms</span> : null}
      {requestId ? <span>request {requestId}</span> : null}
    </div>
  );
}

function ResultByline({ result }: { result: ExaResult }) {
  const parts = [result.author, result.publishedDate].filter(Boolean);

  return (
    <div className="mt-1 space-y-1">
      <a
        className="block break-all font-mono text-xs leading-5 text-white/45 underline underline-offset-4 transition hover:text-white/70"
        href={externalHref(result.url)}
        rel="noreferrer"
        target="_blank"
      >
        {result.url}
      </a>
      {parts.length ? <p className="text-xs text-white/45">{parts.join(" / ")}</p> : null}
    </div>
  );
}

function externalHref(url: string) {
  const trimmedUrl = url.trim();

  try {
    return new URL(trimmedUrl).toString();
  } catch {
    try {
      return new URL(`https://${trimmedUrl}`).toString();
    } catch {
      return trimmedUrl;
    }
  }
}

function EmptyState({ copy }: { copy: string }) {
  return (
    <div className="flex min-h-[28rem] items-center justify-center rounded-[6px] border border-dashed border-white/15 text-center text-white/45">
      <p className="max-w-xs text-sm leading-6">{copy}</p>
    </div>
  );
}
