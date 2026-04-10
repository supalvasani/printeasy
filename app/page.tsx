"use client";

import { ConfigPanel } from "../components/ConfigPanel";
import { FileList } from "../components/FileList";
import { Tabs } from "../components/Tabs";
import { PrintProvider, usePrintContext } from "../context/PrintContext";

function PrintEasyPageInner() {
  const { tab, files, global } = usePrintContext();
  const overriddenFiles = files.filter((f) => f.hasOverride.copies || f.hasOverride.sides).length;

  return (
    <div className="min-h-screen text-zinc-950 dark:text-zinc-50">
      <main className="mx-auto w-full max-w-5xl px-4 py-8 md:py-10">
        <section className="rounded-2xl border border-zinc-200/80 bg-white/80 p-5 shadow-[0_20px_50px_rgba(20,22,19,0.08)] backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
                Engineering Assessment
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">PrintEasy Configurator</h1>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Global settings in [All]. Per-file overrides in [Files].
              </p>
            </div>
            <Tabs />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 md:col-span-2 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    Ordering At PrintEasy
                  </p>
                  <h2 className="mt-1 text-xl font-bold tracking-tight">
                    {files.length} Documents
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {overriddenFiles} file{overriddenFiles === 1 ? "" : "s"} with local overrides
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                    {global.pageSize}
                  </span>
                  <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                    {global.printMode === "bw" ? "B&W" : "Color"}
                  </span>
                </div>
              </div>
            </div>

            {tab === "all" ? (
              <>
                <ConfigPanel />
                <FileList />
              </>
            ) : (
              <>
                <FileList />
                <ConfigPanel />
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <PrintProvider>
      <PrintEasyPageInner />
    </PrintProvider>
  );
}
