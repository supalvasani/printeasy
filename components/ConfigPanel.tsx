"use client";

import { useId } from "react";
import {
	usePrintContext,
	type PageSize,
	type PrintMode,
	type Sides,
} from "../context/PrintContext";

export function ConfigPanel() {
	const {
		tab,
		global,
		setGlobalCopies,
		setGlobalSides,
		setGlobalPageSize,
		setGlobalPrintMode,
		selectedFile,
		setSelectedFileCopies,
		setSelectedFileSides,
		setSelectedFilePageSize,
		setSelectedFilePrintMode,
	} = usePrintContext();

	const copiesId = useId();
	const sidesId = useId();
	const pageSizeId = useId();
	const printModeId = useId();

	const isAll = tab === "all";
	const heading = isAll ? "Global configuration" : `Configuration for ${selectedFile?.name ?? "(select a file)"}`;

	const copiesValue = isAll ? global.copies : selectedFile?.effective.copies ?? global.copies;
	const sidesValue: Sides = isAll ? global.sides : selectedFile?.effective.sides ?? global.sides;
	const pageSizeValue: PageSize = isAll ? global.pageSize : selectedFile?.effective.pageSize ?? global.pageSize;
	const printModeValue: PrintMode = isAll ? global.printMode : selectedFile?.effective.printMode ?? global.printMode;

	const applyCopies = (next: number) => {
		if (isAll) {
			setGlobalCopies(next);
		} else {
			setSelectedFileCopies(next);
		}
	};

	const decrementCopies = () => {
		applyCopies(Math.max(1, copiesValue - 1));
	};

	const incrementCopies = () => {
		applyCopies(copiesValue + 1);
	};

	const onSidesChange = (next: Sides) => {
		if (isAll) {
			setGlobalSides(next);
		} else {
			setSelectedFileSides(next);
		}
	};

	const onPageSizeChange = (next: PageSize) => {
		if (isAll) {
			setGlobalPageSize(next);
		} else {
			setSelectedFilePageSize(next);
		}
	};

	const onPrintModeChange = (next: PrintMode) => {
		if (isAll) {
			setGlobalPrintMode(next);
		} else {
			setSelectedFilePrintMode(next);
		}
	};

	return (
		<div className="rounded-xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/90">
			<div className="flex items-start justify-between gap-2">
				<div>
					<div className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
						{isAll ? "All Files" : "Local Override"}
					</div>
					<div className="mt-1 text-base font-semibold text-zinc-950 dark:text-zinc-50">{heading}</div>
				</div>
				<span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
					{isAll ? "Global" : "Selected file"}
				</span>
			</div>

			<div className="mt-4 grid grid-cols-1 gap-4">
				<div>
					<label htmlFor={copiesId} className="block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-600 dark:text-zinc-300">
						Copies
					</label>
					<div className="mt-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-900/50">
						<div className="flex items-center gap-2">
							<button
								type="button"
								onClick={decrementCopies}
								className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-lg font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
								aria-label="Decrease copies"
							>
								-
							</button>
							<div className="flex-1 rounded-lg bg-zinc-900 px-3 py-2.5 text-center font-mono text-lg font-semibold text-zinc-100 dark:bg-zinc-800 dark:text-zinc-100">
								{copiesValue}
							</div>
							<button
								type="button"
								onClick={incrementCopies}
								className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-lg font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
								aria-label="Increase copies"
							>
								+
							</button>
						</div>
						<input id={copiesId} type="number" min={1} step={1} value={copiesValue} readOnly className="sr-only" />
					</div>
					{!isAll && selectedFile && !selectedFile.hasOverride.copies && (
						<div className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">Using global Copies</div>
					)}
				</div>

				<div>
					<label htmlFor={sidesId} className="block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-600 dark:text-zinc-300">
						Sides
					</label>
					<div id={sidesId} className="mt-2 grid grid-cols-2 gap-2">
						<button
							type="button"
							onClick={() => onSidesChange("single")}
							className={
								"rounded-xl border px-3 py-3 text-left transition " +
								(sidesValue === "single"
									? "border-zinc-800 bg-zinc-800 text-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
									: "border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:bg-zinc-900")
							}
						>
							<div className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-80">Sides</div>
							<div className="mt-1 text-sm font-semibold">Single</div>
						</button>
						<button
							type="button"
							onClick={() => onSidesChange("double")}
							className={
								"rounded-xl border px-3 py-3 text-left transition " +
								(sidesValue === "double"
									? "border-zinc-800 bg-zinc-800 text-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
									: "border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:bg-zinc-900")
							}
						>
							<div className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-80">Sides</div>
							<div className="mt-1 text-sm font-semibold">Double</div>
						</button>
					</div>
					{!isAll && selectedFile && !selectedFile.hasOverride.sides && (
						<div className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">Using global Sides</div>
					)}
				</div>

				<div>
					<label htmlFor={pageSizeId} className="block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-600 dark:text-zinc-300">
						Page Size
					</label>
					<div id={pageSizeId} className="mt-2 grid grid-cols-3 gap-2">
						{(["A4", "A3", "Letter"] as PageSize[]).map((size) => (
							<button
								key={size}
								type="button"
								onClick={() => onPageSizeChange(size)}
								className={
									"rounded-xl border px-2 py-3 text-center text-sm font-semibold transition " +
									(pageSizeValue === size
										? "border-zinc-800 bg-zinc-800 text-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
										: "border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:bg-zinc-900")
								}
							>
								{size}
							</button>
						))}
					</div>
				</div>

				<div>
					<label htmlFor={printModeId} className="block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-600 dark:text-zinc-300">
						Print Mode
					</label>
					<div id={printModeId} className="mt-2 grid grid-cols-2 gap-2">
						<button
							type="button"
							onClick={() => onPrintModeChange("bw")}
							className={
								"rounded-xl border px-3 py-3 text-left transition " +
								(printModeValue === "bw"
									? "border-zinc-800 bg-zinc-800 text-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
									: "border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:bg-zinc-900")
							}
						>
							<div className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-80">Mode</div>
							<div className="mt-1 text-sm font-semibold">B&W</div>
						</button>
						<button
							type="button"
							onClick={() => onPrintModeChange("color")}
							className={
								"rounded-xl border px-3 py-3 text-left transition " +
								(printModeValue === "color"
									? "border-zinc-800 bg-zinc-800 text-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
									: "border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:bg-zinc-900")
							}
						>
							<div className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-80">Mode</div>
							<div className="mt-1 text-sm font-semibold">Color</div>
						</button>
					</div>
				</div>

				{!isAll && selectedFile?.validationError && (
					<div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
						{selectedFile.validationError}
					</div>
				)}

				{isAll && (
					<div className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
						Tip: Files with local overrides keep their custom value unless you edit that same property in [Files].
					</div>
				)}
			</div>
		</div>
	);
}

