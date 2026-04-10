"use client";

import { usePrintContext } from "../context/PrintContext";

export function FileList() {
	const { files, selectedFileId, selectFile } = usePrintContext();

	return (
		<div className="rounded-xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/90">
			<div className="mb-3 flex items-center justify-between gap-2">
				<div>
					<h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-700 dark:text-zinc-300">Files</h2>
					<p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Files will be printed in listed order</p>
				</div>
				<div className="flex items-center gap-2">
					<span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
						{files.length} total
					</span>
					<button
						type="button"
						disabled
						className="cursor-not-allowed rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
					>
						+ Add More
					</button>
				</div>
			</div>
			<div className="flex max-h-[520px] flex-col gap-2 overflow-auto pr-1">
				{files.map((file) => {
					const isSelected = file.id === selectedFileId;
					return (
						<button
							key={file.id}
							type="button"
							onClick={() => selectFile(file.id)}
							className={
								"w-full rounded-xl border p-3 text-left transition-colors " +
								(isSelected
									? "border-amber-500/70 bg-amber-50/70 ring-1 ring-amber-500/30 dark:border-amber-300/50 dark:bg-amber-900/10 dark:ring-amber-300/20"
									: "border-zinc-200 bg-white hover:bg-zinc-50 dark:border-zinc-800 dark:bg-black dark:hover:bg-zinc-950")
							}
						>
							<div className="flex items-start justify-between gap-3">
								<div className="min-w-0">
									<div className="truncate text-base font-semibold text-zinc-950 dark:text-zinc-50">
										{file.name}
									</div>
									<div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
										{file.originalPages} page{file.originalPages === 1 ? "" : "s"} · {file.effective.pageSize} · {file.effective.printMode === "bw" ? "B&W" : "Color"} · Copies {file.effective.copies} · {file.effective.sides === "double" ? "Double" : "Single"} sided
									</div>
									<div className="mt-2 flex flex-wrap items-center gap-2">
										<span className="rounded-full bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
											{file.effective.pageSize}
										</span>
										<span className="rounded-full bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
											{file.effective.printMode === "bw" ? "B&W" : "Color"}
										</span>
										<span className="rounded-full bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
											{file.originalPages}p
										</span>
										<span className="rounded-full bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
											{file.effective.sides === "double" ? "2-sided" : "1-sided"}
										</span>
										{(file.hasOverride.copies || file.hasOverride.sides) && (
											<span className="rounded-full bg-amber-100 px-2 py-1 text-[11px] font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
												Override
											</span>
										)}
									</div>
									{(file.hasOverride.copies || file.hasOverride.sides) && (
										<div className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
											Overrides: {file.hasOverride.copies ? "Copies" : ""}
											{file.hasOverride.copies && file.hasOverride.sides ? ", " : ""}
											{file.hasOverride.sides ? "Sides" : ""}
										</div>
									)}
								</div>
							</div>
							{file.validationError && (
								<div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
									{file.validationError}
								</div>
							)}
						</button>
					);
				})}
			</div>
		</div>
	);
}

