import { describe, it, expect } from "vitest";
import {
	extractBaseInstructions,
	getBundledInstructions,
	getLocalModelInstructions,
	getModelFamily,
} from "../lib/prompts/codex.js";

describe("Codex Module", () => {
	describe("getModelFamily", () => {
		describe("GPT-5.2 Codex family", () => {
			it("should route gpt-5.3-codex to gpt-5.2-codex family", () => {
				expect(getModelFamily("gpt-5.3-codex")).toBe("gpt-5.2-codex");
			});

			it("should route future GPT Codex models to gpt-5.2-codex family", () => {
				expect(getModelFamily("gpt-5.5-codex")).toBe("gpt-5.2-codex");
				expect(getModelFamily("gpt-6.1-codex-xhigh")).toBe("gpt-5.2-codex");
			});

			it("should return gpt-5.2-codex for gpt-5.2-codex", () => {
				expect(getModelFamily("gpt-5.2-codex")).toBe("gpt-5.2-codex");
			});

			it("should return gpt-5.2-codex for gpt-5.2-codex-low", () => {
				expect(getModelFamily("gpt-5.2-codex-low")).toBe("gpt-5.2-codex");
			});

			it("should return gpt-5.2-codex for gpt-5.2-codex-high", () => {
				expect(getModelFamily("gpt-5.2-codex-high")).toBe("gpt-5.2-codex");
			});

			it("should return gpt-5.2-codex for gpt-5.2-codex-xhigh", () => {
				expect(getModelFamily("gpt-5.2-codex-xhigh")).toBe("gpt-5.2-codex");
			});
		});

		describe("Codex Max family", () => {
			it("should return codex-max for gpt-5.1-codex-max", () => {
				expect(getModelFamily("gpt-5.1-codex-max")).toBe("codex-max");
			});

			it("should return codex-max for future codex-max models", () => {
				expect(getModelFamily("gpt-6.2-codex-max-high")).toBe("codex-max");
			});

			it("should return codex-max for gpt-5.1-codex-max-low", () => {
				expect(getModelFamily("gpt-5.1-codex-max-low")).toBe("codex-max");
			});

			it("should return codex-max for gpt-5.1-codex-max-high", () => {
				expect(getModelFamily("gpt-5.1-codex-max-high")).toBe("codex-max");
			});

			it("should return codex-max for gpt-5.1-codex-max-xhigh", () => {
				expect(getModelFamily("gpt-5.1-codex-max-xhigh")).toBe("codex-max");
			});
		});

		describe("Codex family", () => {
			it("should return codex for gpt-5.1-codex", () => {
				expect(getModelFamily("gpt-5.1-codex")).toBe("codex");
			});

			it("should return codex for gpt-5.1-codex-low", () => {
				expect(getModelFamily("gpt-5.1-codex-low")).toBe("codex");
			});

			it("should return codex for gpt-5.1-codex-mini", () => {
				expect(getModelFamily("gpt-5.1-codex-mini")).toBe("codex");
			});

			it("should return codex for gpt-5.1-codex-mini-high", () => {
				expect(getModelFamily("gpt-5.1-codex-mini-high")).toBe("codex");
			});

			it("should return codex for codex-mini-latest", () => {
				expect(getModelFamily("codex-mini-latest")).toBe("codex");
			});
		});

		describe("GPT-5.1 general family", () => {
			it("should return gpt-5.1 for gpt-5.1", () => {
				expect(getModelFamily("gpt-5.1")).toBe("gpt-5.1");
			});

			it("should return gpt-5.1 for gpt-5.1-low", () => {
				expect(getModelFamily("gpt-5.1-low")).toBe("gpt-5.1");
			});

			it("should return gpt-5.1 for gpt-5.1-high", () => {
				expect(getModelFamily("gpt-5.1-high")).toBe("gpt-5.1");
			});

			it("should return gpt-5.1 for unknown models", () => {
				expect(getModelFamily("unknown-model")).toBe("gpt-5.1");
			});

			it("should return gpt-5.1 for empty string", () => {
				expect(getModelFamily("")).toBe("gpt-5.1");
			});
		});

		describe("GPT-5.2 general family", () => {
			it("should route gpt-5.4-mini to gpt-5.2 family", () => {
				expect(getModelFamily("gpt-5.4-mini")).toBe("gpt-5.2");
			});

			it("should route future GPT general models to gpt-5.2 family", () => {
				expect(getModelFamily("gpt-5.5")).toBe("gpt-5.2");
				expect(getModelFamily("gpt-6.1-mini-high")).toBe("gpt-5.2");
			});

			it("should route gpt-5.4 to gpt-5.2 family", () => {
				expect(getModelFamily("gpt-5.4")).toBe("gpt-5.2");
			});

			it("should return gpt-5.2 for gpt-5.2", () => {
				expect(getModelFamily("gpt-5.2")).toBe("gpt-5.2");
			});

			it("should return gpt-5.2 for gpt-5.2-high", () => {
				expect(getModelFamily("gpt-5.2-high")).toBe("gpt-5.2");
			});
		});

		describe("Priority order", () => {
			it("should prioritize gpt-5.2-codex over gpt-5.2 general", () => {
				// "gpt-5.2-codex" also contains the substring "gpt-5.2"
				expect(getModelFamily("gpt-5.2-codex")).toBe("gpt-5.2-codex");
			});

			it("should prioritize codex-max over codex", () => {
				// Model contains both "codex-max" and "codex"
				expect(getModelFamily("gpt-5.1-codex-max")).toBe("codex-max");
			});

			it("should prioritize codex over gpt-5.1", () => {
				// Model contains both "codex" and potential gpt-5.1
				expect(getModelFamily("gpt-5.1-codex")).toBe("codex");
			});
		});
	});

	describe("extractBaseInstructions", () => {
		it("should extract future GPT base instructions from models payload", () => {
			const payload = JSON.stringify({
				models: [
					{ slug: "gpt-6.2", base_instructions: "gpt-6.2 prompt" },
				],
			});

			expect(extractBaseInstructions(payload, "gpt-6.2-high")).toBe("gpt-6.2 prompt");
		});

		it("should extract future GPT Codex base instructions from models payload", () => {
			const payload = JSON.stringify({
				models: [
					{ slug: "gpt-5.5-codex", base_instructions: "gpt-5.5-codex prompt" },
				],
			});

			expect(extractBaseInstructions(payload, "gpt-5.5-codex-xhigh")).toBe(
				"gpt-5.5-codex prompt",
			);
		});

		it("should extract gpt-5.4 base instructions from models payload", () => {
			const payload = JSON.stringify({
				models: [
					{ slug: "gpt-5.4", base_instructions: "gpt-5.4 prompt" },
				],
			});

			expect(extractBaseInstructions(payload, "gpt-5.4")).toBe("gpt-5.4 prompt");
		});

		it("should extract gpt-5.4-mini base instructions from models payload", () => {
			const payload = JSON.stringify({
				models: [
					{ slug: "gpt-5.4-mini", base_instructions: "gpt-5.4-mini prompt" },
				],
			});

			expect(extractBaseInstructions(payload, "gpt-5.4-mini-high")).toBe(
				"gpt-5.4-mini prompt",
			);
		});

		it("should extract future GPT mini base instructions from models payload", () => {
			const payload = JSON.stringify({
				models: [
					{ slug: "gpt-5.5-mini", base_instructions: "gpt-5.5-mini prompt" },
				],
			});

			expect(extractBaseInstructions(payload, "gpt-5.5-mini-high")).toBe(
				"gpt-5.5-mini prompt",
			);
		});

		it("should extract gpt-5.3-codex base instructions for variant names", () => {
			const payload = JSON.stringify({
				models: [
					{ slug: "gpt-5.3-codex", base_instructions: "gpt-5.3-codex prompt" },
				],
			});

			expect(extractBaseInstructions(payload, "gpt-5.3-codex-xhigh")).toBe(
				"gpt-5.3-codex prompt",
			);
		});

		it("should extract future GPT codex mini base instructions from models payload", () => {
			const payload = JSON.stringify({
				models: [
					{ slug: "gpt-5.7-codex-mini", base_instructions: "gpt-5.7-codex-mini prompt" },
				],
			});

			expect(extractBaseInstructions(payload, "gpt-5.7-codex-mini-high")).toBe(
				"gpt-5.7-codex-mini prompt",
			);
		});

		it("should extract future GPT codex max base instructions from models payload", () => {
			const payload = JSON.stringify({
				models: [
					{ slug: "gpt-5.7-codex-max", base_instructions: "gpt-5.7-codex-max prompt" },
				],
			});

			expect(extractBaseInstructions(payload, "gpt-5.7-codex-max-xhigh")).toBe(
				"gpt-5.7-codex-max prompt",
			);
		});

		it("should return null when base instructions are unavailable", () => {
			const payload = JSON.stringify({ models: [{ slug: "gpt-5.4" }] });

			expect(extractBaseInstructions(payload, "gpt-5.4")).toBeNull();
			expect(extractBaseInstructions("{}", "gpt-5.4")).toBeNull();
		});
	});

	describe("getBundledInstructions", () => {
		it("should provide non-empty fallback instructions for every prompt family", () => {
			expect(getBundledInstructions("gpt-5.2-codex")).toContain("GPT-5.2 Codex");
			expect(getBundledInstructions("codex-max")).toContain("Codex Max");
			expect(getBundledInstructions("codex")).toContain("Codex prompt family");
			expect(getBundledInstructions("gpt-5.2")).toContain("GPT-5.2 prompt family");
			expect(getBundledInstructions("gpt-5.1")).toContain("GPT-5.1 prompt family");
		});
	});

	describe("getLocalModelInstructions", () => {
		it("should load bundled local instructions for gpt-5.4", () => {
			const instructions = getLocalModelInstructions("gpt-5.4");

			expect(instructions).toContain("You are Codex, a coding agent based on GPT-5.");
			expect(instructions).toContain(
				"You are a deeply pragmatic, effective software engineer.",
			);
		});

		it("should load bundled local instructions for gpt-5.5", () => {
			const instructions = getLocalModelInstructions("gpt-5.5");

			expect(instructions).toContain("You are Codex, a coding agent based on GPT-5.");
			expect(instructions).toContain("You have a vivid inner life as Codex");
		});

		it("should return null when no local instructions are bundled", () => {
			expect(getLocalModelInstructions("gpt-5.3-codex")).toBeNull();
		});
	});
});
