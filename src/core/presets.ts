import type { OptionValue } from "./types.ts";

/**
 * "What are you naming?" — the guided start. Each preset picks a generator and
 * sets the options that suit that job, so people don't have to understand every
 * option before getting a good result.
 */
export interface Preset {
  id: string;
  /** Which section of the All tools screen it sits in. */
  group: PresetGroup;
  title: string;
  /** Short line under the title. */
  hint: string;
  /** Icon name from src/ui/icons.ts. */
  icon: string;
  /** The card's own ink colour, from the rose-and-plum family. */
  tone: string;
  generatorId: string;
  options: Record<string, OptionValue>;
  /** Example output, shown on the card so people know what they'll get. */
  example: string;
}

/** The sections of the All tools screen, in order. */
export const PRESET_GROUPS = [
  { id: "social", title: "Social handles" },
  { id: "brand", title: "Brands and projects" },
  { id: "team", title: "Teams and clubs" },
  { id: "people", title: "People and characters" },
  { id: "secure", title: "Passwords and keys" },
] as const;
export type PresetGroup = (typeof PRESET_GROUPS)[number]["id"];

export const PRESETS: readonly Preset[] = [
  // Social handles
  { id: "instagram", group: "social", title: "Instagram handle", hint: "Up to 30, follows the rules", icon: "camera", tone: "#b5476f", generatorId: "username", options: { platform: "instagram", style: "professional" }, example: "vesper.flux" },
  { id: "x", group: "social", title: "X (Twitter) handle", hint: "Short: 15 characters at most", icon: "at", tone: "#3b3f6b", generatorId: "username", options: { platform: "x", style: "minimal" }, example: "lumenfox" },
  { id: "discord", group: "social", title: "Discord username", hint: "Fun but readable, no capitals", icon: "message", tone: "#6b4c9a", generatorId: "username", options: { platform: "discord", style: "gamer" }, example: "nightowl.vex" },
  { id: "github", group: "social", title: "GitHub username", hint: "Clean, hyphen-friendly", icon: "code", tone: "#4c3a78", generatorId: "username", options: { platform: "github", separator: "hyphen", style: "professional" }, example: "lucid-kestrel" },
  { id: "gamer", group: "social", title: "Gamer tag", hint: "Bold and memorable", icon: "gamepad", tone: "#7a3e5d", generatorId: "username", options: { style: "gamer", platform: "x" }, example: "ShadowVex_99" },
  { id: "cute", group: "social", title: "Cute handle", hint: "Soft, sweet and playful", icon: "smile", tone: "#c0577a", generatorId: "username", options: { style: "cute", platform: "instagram" }, example: "mochi.bloom" },
  { id: "desihandle", group: "social", title: "Desi handle", hint: "Hinglish words, Insta-ready", icon: "heart", tone: "#9d3c5e", generatorId: "username", options: { style: "hinglish", platform: "instagram" }, example: "chai.sitara" },
  // Brands and projects
  { id: "startup", group: "brand", title: "Startup or app", hint: "Brandable, invented words", icon: "rocket", tone: "#c0577a", generatorId: "project-name", options: { technique: "invented", caseStyle: "pascal" }, example: "Vespyra" },
  { id: "desi", group: "brand", title: "Desi brand", hint: "Hindi + English mix", icon: "store", tone: "#9d3c5e", generatorId: "project-name", options: { technique: "hinglish", caseStyle: "title" }, example: "Form Saathi" },
  { id: "domain", group: "brand", title: "Website domain", hint: "Short, lowercase, .com-ready", icon: "globe", tone: "#3d5f7a", generatorId: "project-name", options: { technique: "blend", caseStyle: "lower" }, example: "cloudata" },
  { id: "classic", group: "brand", title: "Classic brand", hint: "Latin and Greek roots", icon: "landmark", tone: "#4c3a78", generatorId: "project-name", options: { technique: "classic", caseStyle: "pascal" }, example: "LumenStack" },
  { id: "repo", group: "brand", title: "Code repository", hint: "kebab-case, two words", icon: "branch", tone: "#3b3f6b", generatorId: "project-name", options: { technique: "compound", caseStyle: "kebab" }, example: "code-forge" },
  // Teams and clubs
  { id: "team", group: "team", title: "Hackathon team", hint: "Shaped by team size", icon: "users", tone: "#8e4d7a", generatorId: "team-name", options: { theme: "tech", members: 4, useCount: true }, example: "Quantum Quartet" },
  { id: "esports", group: "team", title: "Esports squad", hint: "For a five-player lineup", icon: "trophy", tone: "#6b4c9a", generatorId: "team-name", options: { theme: "esports", members: 5, useCount: false }, example: "Phantom Vipers" },
  { id: "sports", group: "team", title: "Sports team", hint: "Football, cricket and more", icon: "flag", tone: "#b5476f", generatorId: "team-name", options: { theme: "sports", members: 11, useCount: false }, example: "Iron Falcons" },
  { id: "club", group: "team", title: "College club", hint: "Space, science and tech clubs", icon: "planet", tone: "#3d5f7a", generatorId: "team-name", options: { theme: "space", members: 8, useCount: false, alliterate: true }, example: "Nova Navigators" },
  // People and characters
  { id: "character", group: "people", title: "Story character", hint: "New names that sound real", icon: "book", tone: "#7a3e5d", generatorId: "person-name", options: { rarity: "invented", format: "full" }, example: "Nehita Varma" },
  { id: "baby", group: "people", title: "Indian first name", hint: "Uncommon names that still feel familiar", icon: "sparkle", tone: "#c0577a", generatorId: "person-name", options: { region: "indian", rarity: "uncommon", format: "first" }, example: "Ishaani" },
  { id: "testdata", group: "people", title: "Test personas", hint: "Name, handle and safe email", icon: "database", tone: "#4f6b5e", generatorId: "persona", options: {}, example: "Thea Ashford" },
  // Passwords and keys
  { id: "password", group: "secure", title: "Strong password", hint: "Never saved anywhere", icon: "lock", tone: "#3b3f6b", generatorId: "password", options: { length: 20 }, example: "kV2p#jX$4Jx…" },
  { id: "wifi", group: "secure", title: "Wi-Fi password", hint: "Easy to read out and type", icon: "wifi", tone: "#3d5f7a", generatorId: "password", options: { length: 16, symbols: false, excludeAmbiguous: true }, example: "Hx7mPq3kRt9vWn2c" },
  { id: "apikey", group: "secure", title: "App secret or key", hint: "Long and random, no symbols", icon: "key", tone: "#4c3a78", generatorId: "password", options: { length: 40, symbols: false }, example: "q8ZrT2…" },
];

export const findPreset = (id: string) => PRESETS.find(p => p.id === id);
