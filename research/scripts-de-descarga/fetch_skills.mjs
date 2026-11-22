import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("research_cache/skills");
fs.mkdirSync(outDir, { recursive: true });

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
  Accept: "application/vnd.github.v3+json",
};

async function ghTree(repo) {
  for (const branch of ["main", "master"]) {
    const r = await fetch(`https://api.github.com/repos/${repo}/git/trees/${branch}?recursive=1`, { headers });
    if (r.ok) {
      const data = await r.json();
      const files = (data.tree || [])
        .filter((f) => f.type === "blob" && (f.path.endsWith("SKILL.md") || /cognitive|design|hierarchy|critique|density|distill/i.test(f.path)))
        .map((f) => f.path);
      return { repo, branch, files };
    }
  }
  return { repo, branch: null, files: [] };
}

const repos = [
  "dammyjay93/interface-design",
  "Owl-Listener/designer-skills",
  "lyndonkl/claude",
  "human-avatar/skills-for-humanity",
  "wondelai/skills",
  "carmahhawwari/ui-design-brain",
  "anthropics/knowledge-work-plugins",
  "arla6ka/design.how",
  "pbakaus/impeccable",
  "vercel-labs/agent-skills",
];

async function main() {
  const results = await Promise.all(repos.map(ghTree));
  for (const res of results) {
    console.log(`\n=== ${res.repo} (${res.branch}) ===`);
    console.log(res.files.slice(0, 40).join("\n"));
  }
  fs.writeFileSync(path.join(outDir, "trees.json"), JSON.stringify(results, null, 2));
}

main();
