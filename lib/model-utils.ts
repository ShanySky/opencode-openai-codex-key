export type ParsedModelKind =
	| "general"
	| "general-mini"
	| "codex"
	| "codex-mini"
	| "codex-max";

export interface ParsedModelInfo {
	major: number;
	minor: number | null;
	version: string;
	kind: ParsedModelKind;
}

export function stripProviderPrefix(model: string): string {
	if (!model.includes("/")) {
		return model;
	}

	return model.split("/").pop() ?? model;
}

function tokenizeModel(model: string): string[] {
	return stripProviderPrefix(model)
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
}

export function parseVersionedModel(
	model: string | undefined,
): ParsedModelInfo | null {
	if (!model) {
		return null;
	}

	const tokens = tokenizeModel(model);

	for (let index = 0; index < tokens.length; index += 1) {
		if (tokens[index] !== "gpt") {
			continue;
		}

		const majorToken = tokens[index + 1];
		if (!/^\d+$/.test(majorToken ?? "")) {
			continue;
		}

		const major = Number(majorToken);
		let cursor = index + 2;
		let minor: number | null = null;

		if (/^\d+$/.test(tokens[cursor] ?? "")) {
			minor = Number(tokens[cursor]);
			cursor += 1;
		}

		const nextToken = tokens[cursor];
		const followingToken = tokens[cursor + 1];
		let kind: ParsedModelKind = "general";

		if (nextToken === "codex") {
			if (followingToken === "mini") {
				kind = "codex-mini";
			} else if (followingToken === "max") {
				kind = "codex-max";
			} else {
				kind = "codex";
			}
		} else if (nextToken === "mini") {
			kind = "general-mini";
		}

		return {
			major,
			minor,
			version: minor === null ? String(major) : `${major}.${minor}`,
			kind,
		};
	}

	return null;
}

export function isAtLeastModelVersion(
	model: ParsedModelInfo | null,
	major: number,
	minor = 0,
): boolean {
	if (!model) {
		return false;
	}

	if (model.major !== major) {
		return model.major > major;
	}

	return (model.minor ?? 0) >= minor;
}

export function buildNormalizedModel(model: ParsedModelInfo): string {
	const base = `gpt-${model.version}`;

	switch (model.kind) {
		case "codex-mini":
			return `${base}-codex-mini`;
		case "codex-max":
			return `${base}-codex-max`;
		case "codex":
			return `${base}-codex`;
		case "general-mini":
			return `${base}-mini`;
		default:
			return base;
	}
}
