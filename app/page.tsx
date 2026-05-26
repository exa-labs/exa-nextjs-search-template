import { ExaExplorer } from "./components/ExaExplorer";

export default function Home() {
  return (
    <main className="min-h-dvh px-4 py-4 text-[var(--gray-950)] sm:px-6 lg:h-dvh lg:min-h-0 lg:overflow-hidden lg:px-8">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col lg:h-full lg:min-h-0">
        <header className="mb-6 flex shrink-0 flex-col gap-4 border-b border-[var(--line)] pb-4 sm:flex-row sm:items-center sm:justify-end">
          <nav className="flex gap-2 text-sm">
            <a
              className="rounded-[4px] border border-[var(--gray-200)] bg-white px-3 py-2 text-[var(--greige)] transition hover:border-[var(--gray-300)] hover:text-[var(--charcoal)]"
              href="https://exa.ai/docs"
              rel="noreferrer"
              target="_blank"
            >
              Docs
            </a>
            <a
              className="rounded-[4px] bg-[var(--charcoal)] px-3 py-2 text-white transition hover:bg-[var(--gray-800)]"
              href="https://dashboard.exa.ai/api-keys"
              rel="noreferrer"
              target="_blank"
            >
              <span className="text-white">API keys</span>
            </a>
          </nav>
        </header>

        <section className="mb-5 shrink-0">
          <div>
            <p className="mb-3 font-mono text-sm text-[var(--brand-default)]">
              One API for search, crawling, and research agents
            </p>
            <h1 className="max-w-[1400px] text-[3rem] leading-none text-[var(--charcoal)] sm:text-[4.5rem]">
              The web, organized for agents
            </h1>
          </div>
        </section>

        <ExaExplorer />
      </div>
    </main>
  );
}
