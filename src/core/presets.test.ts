import { describe, expect, it } from "vitest";
import { generateBatch } from "./batch.ts";
import { PRESET_GROUPS, PRESETS } from "./presets.ts";
import { findGenerator } from "./registry.ts";
import { seededRng } from "./rng.ts";
import { validateOptions } from "./validate.ts";

describe("guided-start presets", () => {
  for (const preset of PRESETS) {
    it(`${preset.title}: valid options that generate results`, () => {
      const gen = findGenerator(preset.generatorId);
      expect(gen, `unknown generator ${preset.generatorId}`).toBeDefined();
      const opts = { ...gen!.defaults, ...preset.options };
      // Every option a preset sets must be a real option of that generator.
      for (const key of Object.keys(preset.options)) expect(gen!.fields.some(f => f.key === key), key).toBe(true);
      expect(validateOptions(gen!, opts)).toBeNull();
      expect(generateBatch(gen!, opts, 8, seededRng(preset.id)).values.length).toBeGreaterThan(0);
    });
  }

  it("have unique ids", () => {
    expect(new Set(PRESETS.map(p => p.id)).size).toBe(PRESETS.length);
  });

  it("all belong to a section, and every section has tools", () => {
    const groups = PRESET_GROUPS.map(g => g.id as string);
    for (const preset of PRESETS) expect(groups, preset.id).toContain(preset.group);
    for (const group of groups) expect(PRESETS.some(p => p.group === group), group).toBe(true);
  });

  it("each use an icon that exists", async () => {
    const { ICON_NAMES } = await import("../ui/icons.ts");
    for (const preset of PRESETS) expect(ICON_NAMES, preset.id).toContain(preset.icon);
  });
});
