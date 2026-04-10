"use client";

import { usePrintContext, type TabKey } from "../context/PrintContext";

function TabButton({ tab, label }: { tab: TabKey; label: string }) {
	const { tab: activeTab, setTab } = usePrintContext();
	const isActive = activeTab === tab;

	return (
		<button
			type="button"
			onClick={() => setTab(tab)}
			className={
				"relative rounded-lg px-4 py-2.5 text-sm font-semibold transition-all " +
				(isActive
					? "bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-900"
					: "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50")
			}
			aria-current={isActive ? "page" : undefined}
		>
			{label}
		</button>
	);
}

export function Tabs() {
	return (
		<div className="inline-flex items-center rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900/80">
			<TabButton tab="all" label="All" />
			<TabButton tab="files" label="Files" />
		</div>
	);
}

