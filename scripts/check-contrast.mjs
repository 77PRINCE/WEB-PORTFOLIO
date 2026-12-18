/**
 * WCAG 2.x AA contrast gate for Editorial Engineering palette tokens.
 * Thresholds: >= 4.5:1 for normal text, >= 3.0:1 for large UI/accent elements.
 */
import fs from "node:fs";
import path from "node:path";

const tokensPath = path.resolve("packages/ui/src/styles/tokens.css");
const css = fs.readFileSync(tokensPath, "utf8");

function luminance(hex) {
  const clean = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrastRatio(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function parseBlock(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([\\s\\S]*?)\\}`));
  if (!match) throw new Error(`Missing token block for ${selector}`);
  const vars = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/(--c-[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})/);
    if (m) vars[m[1]] = m[2];
  }
  return vars;
}

const dark = parseBlock(':root, :root[data-theme="dark"]');
const light = parseBlock(':root[data-theme="light"]');

const checks = [
  { mode: "dark", fg: dark["--c-fg"], bg: dark["--c-bg"], min: 4.5, label: "fg / bg" },
  { mode: "dark", fg: dark["--c-fg"], bg: dark["--c-surface"], min: 4.5, label: "fg / surface" },
  {
    mode: "dark",
    fg: dark["--c-fg-variant"],
    bg: dark["--c-bg"],
    min: 4.5,
    label: "fg-variant / bg",
  },
  { mode: "dark", fg: dark["--c-muted"], bg: dark["--c-bg"], min: 4.5, label: "muted / bg" },
  {
    mode: "dark",
    fg: dark["--c-muted"],
    bg: dark["--c-surface"],
    min: 4.5,
    label: "muted / surface",
  },
  { mode: "dark", fg: dark["--c-accent"], bg: dark["--c-bg"], min: 4.5, label: "accent / bg" },
  {
    mode: "dark",
    fg: dark["--c-accent-fg"],
    bg: dark["--c-accent"],
    min: 4.5,
    label: "accent-fg / accent",
  },
  { mode: "dark", fg: dark["--c-signal"], bg: dark["--c-bg"], min: 4.5, label: "signal / bg" },
  {
    mode: "dark",
    fg: dark["--c-signal-fg"],
    bg: dark["--c-signal"],
    min: 4.5,
    label: "signal-fg / signal",
  },
  { mode: "light", fg: light["--c-fg"], bg: light["--c-bg"], min: 4.5, label: "fg / bg" },
  { mode: "light", fg: light["--c-fg"], bg: light["--c-surface"], min: 4.5, label: "fg / surface" },
  {
    mode: "light",
    fg: light["--c-fg-variant"],
    bg: light["--c-bg"],
    min: 4.5,
    label: "fg-variant / bg",
  },
  { mode: "light", fg: light["--c-accent"], bg: light["--c-bg"], min: 4.5, label: "accent / bg" },
  {
    mode: "light",
    fg: light["--c-accent-fg"],
    bg: light["--c-accent"],
    min: 4.5,
    label: "accent-fg / accent",
  },
  {
    mode: "light",
    fg: light["--c-muted"],
    bg: light["--c-bg"],
    min: 3.0,
    label: "muted / bg (large/UI)",
  },
];

let failed = false;
for (const c of checks) {
  if (!c.fg || !c.bg) {
    console.error(`FAIL [${c.mode}] ${c.label}: missing color token`);
    failed = true;
    continue;
  }
  const ratio = contrastRatio(c.fg, c.bg);
  const ok = ratio >= c.min;
  console.log(
    `${ok ? "PASS" : "FAIL"} [${c.mode}] ${c.label}: ${ratio.toFixed(2)}:1 (min ${c.min}:1)`,
  );
  if (!ok) failed = true;
}

if (failed) process.exit(1);
