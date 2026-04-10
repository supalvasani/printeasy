"use client";

import React, {
	createContext,
	useContext,
	useMemo,
	useReducer,
	type ReactNode,
} from "react";

export type TabKey = "all" | "files";
export type Sides = "single" | "double";
export type PageSize = "A4" | "A3" | "Letter";
export type PrintMode = "bw" | "color";

export type GlobalConfig = {
	copies: number;
	sides: Sides;
	pageSize: PageSize;
	printMode: PrintMode;
};

export type FileOverrides = Partial<GlobalConfig>;

export type PrintFile = {
	id: string;
	name: string;
	originalPages: number;
	overrides: FileOverrides;
};

export type EffectiveFile = PrintFile & {
	effective: GlobalConfig;
	validationError?: string;
	hasOverride: {
		copies: boolean;
		sides: boolean;
	};
};

type State = {
	tab: TabKey;
	global: GlobalConfig;
	files: PrintFile[];
	selectedFileId: string | null;
};

type Action =
	| { type: "setTab"; tab: TabKey }
	| { type: "selectFile"; fileId: string }
	| { type: "setGlobalCopies"; copies: number }
	| { type: "setGlobalSides"; sides: Sides }
	| { type: "setGlobalPageSize"; pageSize: PageSize }
	| { type: "setGlobalPrintMode"; printMode: PrintMode }
	| { type: "setFileCopies"; fileId: string; copies: number }
	| { type: "setFileSides"; fileId: string; sides: Sides }
	| { type: "setFilePageSize"; fileId: string; pageSize: PageSize }
	| { type: "setFilePrintMode"; fileId: string; printMode: PrintMode };

const DUPLEX_ERROR =
	"Insufficient pages. Add more pages or increase copies to enable Double Sided printing.";

function clampCopies(raw: number): number {
	if (!Number.isFinite(raw)) return 1;
	return Math.max(1, Math.floor(raw));
}

function computeEffective(global: GlobalConfig, file: PrintFile): EffectiveFile {
	const effective: GlobalConfig = {
		copies: file.overrides.copies ?? global.copies,
		sides: file.overrides.sides ?? global.sides,
		pageSize: file.overrides.pageSize ?? global.pageSize,
		printMode: file.overrides.printMode ?? global.printMode,
	};

	const hasOverride = {
		copies: file.overrides.copies !== undefined,
		sides: file.overrides.sides !== undefined,
	};

	const validationError =
		effective.sides === "double" && file.originalPages * effective.copies < 2
			? DUPLEX_ERROR
			: undefined;

	return { ...file, effective, validationError, hasOverride };
}

const initialState: State = {
	tab: "all",
	global: { copies: 1, sides: "single", pageSize: "A4", printMode: "bw" },
	files: [
		{ id: "file-a", name: "File A", originalPages: 1, overrides: {} },
		{ id: "file-b", name: "File B", originalPages: 3, overrides: {} },
		{ id: "file-c", name: "File C", originalPages: 1, overrides: {} },
	],
	selectedFileId: "file-a",
};

function reducer(state: State, action: Action): State {
	switch (action.type) {
		case "setTab": {
			const nextSelectedFileId =
				action.tab === "files" ? state.selectedFileId ?? state.files[0]?.id ?? null : state.selectedFileId;
			return { ...state, tab: action.tab, selectedFileId: nextSelectedFileId };
		}
		case "selectFile":
			return { ...state, selectedFileId: action.fileId };
		case "setGlobalCopies":
			return { ...state, global: { ...state.global, copies: clampCopies(action.copies) } };
		case "setGlobalSides":
			return { ...state, global: { ...state.global, sides: action.sides } };
		case "setGlobalPageSize":
			return { ...state, global: { ...state.global, pageSize: action.pageSize } };
		case "setGlobalPrintMode":
			return { ...state, global: { ...state.global, printMode: action.printMode } };
		case "setFileCopies": {
			const nextCopies = clampCopies(action.copies);
			return {
				...state,
				files: state.files.map((file) => {
					if (file.id !== action.fileId) return file;
					const shouldClear = nextCopies === state.global.copies;
					return {
						...file,
						overrides: (() => {
							if (!shouldClear) return { ...file.overrides, copies: nextCopies };
							const nextOverrides = { ...file.overrides };
							delete nextOverrides.copies;
							return nextOverrides;
						})(),
					};
				}),
			};
		}
		case "setFileSides": {
			return {
				...state,
				files: state.files.map((file) => {
					if (file.id !== action.fileId) return file;
					const shouldClear = action.sides === state.global.sides;
					return {
						...file,
						overrides: (() => {
							if (!shouldClear) return { ...file.overrides, sides: action.sides };
							const nextOverrides = { ...file.overrides };
							delete nextOverrides.sides;
							return nextOverrides;
						})(),
					};
				}),
			};
		}
		case "setFilePageSize": {
			return {
				...state,
				files: state.files.map((file) => {
					if (file.id !== action.fileId) return file;
					const shouldClear = action.pageSize === state.global.pageSize;
					return {
						...file,
						overrides: (() => {
							if (!shouldClear) return { ...file.overrides, pageSize: action.pageSize };
							const nextOverrides = { ...file.overrides };
							delete nextOverrides.pageSize;
							return nextOverrides;
						})(),
					};
				}),
			};
		}
		case "setFilePrintMode": {
			return {
				...state,
				files: state.files.map((file) => {
					if (file.id !== action.fileId) return file;
					const shouldClear = action.printMode === state.global.printMode;
					return {
						...file,
						overrides: (() => {
							if (!shouldClear) return { ...file.overrides, printMode: action.printMode };
							const nextOverrides = { ...file.overrides };
							delete nextOverrides.printMode;
							return nextOverrides;
						})(),
					};
				}),
			};
		}
		default:
			return state;
	}
}

type ContextValue = {
	tab: TabKey;
	setTab: (tab: TabKey) => void;
	global: GlobalConfig;
	setGlobalCopies: (copies: number) => void;
	setGlobalSides: (sides: Sides) => void;
	setGlobalPageSize: (pageSize: PageSize) => void;
	setGlobalPrintMode: (printMode: PrintMode) => void;
	files: EffectiveFile[];
	selectedFileId: string | null;
	selectedFile?: EffectiveFile;
	selectFile: (fileId: string) => void;
	setSelectedFileCopies: (copies: number) => void;
	setSelectedFileSides: (sides: Sides) => void;
	setSelectedFilePageSize: (pageSize: PageSize) => void;
	setSelectedFilePrintMode: (printMode: PrintMode) => void;
};

const PrintContext = createContext<ContextValue | null>(null);

export function PrintProvider({ children }: { children: ReactNode }) {
	const [state, dispatch] = useReducer(reducer, initialState);

	const effectiveFiles = useMemo(
		() => state.files.map((file) => computeEffective(state.global, file)),
		[state.files, state.global]
	);

	const selectedFile = useMemo(() => {
		if (!state.selectedFileId) return undefined;
		return effectiveFiles.find((f) => f.id === state.selectedFileId);
	}, [effectiveFiles, state.selectedFileId]);

	const value: ContextValue = useMemo(
		() => ({
			tab: state.tab,
			setTab: (tab) => dispatch({ type: "setTab", tab }),
			global: state.global,
			setGlobalCopies: (copies) => dispatch({ type: "setGlobalCopies", copies }),
			setGlobalSides: (sides) => dispatch({ type: "setGlobalSides", sides }),
			setGlobalPageSize: (pageSize) => dispatch({ type: "setGlobalPageSize", pageSize }),
			setGlobalPrintMode: (printMode) => dispatch({ type: "setGlobalPrintMode", printMode }),
			files: effectiveFiles,
			selectedFileId: state.selectedFileId,
			selectedFile,
			selectFile: (fileId) => dispatch({ type: "selectFile", fileId }),
			setSelectedFileCopies: (copies) => {
				if (!state.selectedFileId) return;
				dispatch({ type: "setFileCopies", fileId: state.selectedFileId, copies });
			},
			setSelectedFileSides: (sides) => {
				if (!state.selectedFileId) return;
				dispatch({ type: "setFileSides", fileId: state.selectedFileId, sides });
			},
			setSelectedFilePageSize: (pageSize) => {
				if (!state.selectedFileId) return;
				dispatch({ type: "setFilePageSize", fileId: state.selectedFileId, pageSize });
			},
			setSelectedFilePrintMode: (printMode) => {
				if (!state.selectedFileId) return;
				dispatch({ type: "setFilePrintMode", fileId: state.selectedFileId, printMode });
			},
		}),
		[effectiveFiles, selectedFile, state.global, state.selectedFileId, state.tab]
	);

	return <PrintContext.Provider value={value}>{children}</PrintContext.Provider>;
}

export function usePrintContext(): ContextValue {
	const ctx = useContext(PrintContext);
	if (!ctx) throw new Error("usePrintContext must be used within PrintProvider");
	return ctx;
}

