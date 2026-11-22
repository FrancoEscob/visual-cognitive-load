import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("research_cache/top_skills");
fs.mkdirSync(outDir, { recursive: true });
const headers = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" };

const treesPath = path.resolve("research_cache/skills/trees.json");
const trees = JSON.parse(fs.readFileSync(treesPath, "utf8"));

// Find matching interesting skill paths across repos
const targets = [
  ["dammyjay93/interface-design", "main", ".claude/skills/interface-design/SKILL.md"],
  ["dammyjay93/interface-design", "main", ".claude/commands/design-deslop.md"],
  ["dammyjay93/interface-design", "main", ".claude/commands/design-review.md"],
  ["pbakaus/impeccable", "main", ".claude/skills/impeccable/reference/distill.md"],
  ["pbakaus/impeccable", "main", ".claude/skills/impeccable/reference/critique-rubric.md"],
  ["arla6ka/design.how", "main", "skills/ui-review/SKILL.md"],
  ["arla6ka/design.how", "main", "skills/build-design-system/references/taste.md"],
  ["arla6ka/design.how", "main", "skills/build-design-system/references/traps.md"],
  ["human-avatar/skills-for-humanity", "main", "skills/s4h-cognition-cognitive-load/SKILL.md"],
  ["human-avatar/skills-for-humanity", "main", "skills/s4h-aesthetic-simplicity-analysis/SKILL.md"],
  ["anthropics/knowledge-work-plugins", "main", "design/skills/design-critique/SKILL.md"],
];

// Also pick specific files dynamically from Owl-Listener, wondelai, carmahhawwari
for (const t of trees) {
  if (t.repo === "Owl-Listener/designer-skills") {
    for (const f of t.files) {
      if (/(visual-hierarchy|information-density|cognitive|critique|gestalt)/i.test(f) && f.endsWith("SKILL.md")) {
        targets.push([t.repo, t.branch, f]);
      }
    }
  }
  if (t.repo === "wondelai/skills" || t.repo === "carmahhawwari/ui-design-brain") {
    for (const f of t.files) {
      if (/(refactoring-ui|ui-design|cognitive|visual|hierarchy|laws-of-ux|design)/i.test(f) && f.endsWith("SKILL.md")) {
        targets.push([t.repo, t.branch, f]);
      }
    }
  }
}

console.log(`Downloading ${targets.length} skill files...`);
await Promise.all(
  targets.map(async ([repo, branch, fp]) => {
    const url = `https://raw.githubusercontent.com/${repo}/${branch}/${fp}`;
    try {
      const r = await fetch(url, { headers });
      if (!r.ok) {
        console.log(`FAIL ${r.status}: ${repo}/${fp}`);
        return;
      }
      const txt = await r.text();
      const safeName = `${repo.replace("/", "__")}__${fp.replace(/\//g, "__")}`;
      fs.writeFileSync(path.join(outDir, safeName), txt);
      const lines = txt.split(/\r?\n/).length;
      console.log(`OK (${lines} lines, ${txt.length} chars): ${safeName}`);
    } catch (e) {
      console.log(`ERR ${repo}/${fp}: ${e.message}`);
    }
  })
);
