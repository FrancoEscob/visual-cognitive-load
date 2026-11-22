import fs from "node:fs";
import path from "node:path";

const out = path.resolve("research_cache/uxkero");
fs.mkdirSync(out, { recursive: true });
const headers = { "User-Agent": "Mozilla/5.0" };

async function pull(repo) {
  for (const br of ["main", "master"]) {
    const r = await fetch(`https://api.github.com/repos/${repo}/git/trees/${br}?recursive=1`, { headers });
    if (!r.ok) continue;
    const d = await r.json();
    const files = (d.tree || []).filter((f) => f.type === "blob" && f.path.endsWith(".md")).map((f) => f.path);
    console.log(`=== ${repo} (${br}) ===`);
    console.log(files.join("\n"));
    for (const fp of files.slice(0, 15)) {
      const t = await (await fetch(`https://raw.githubusercontent.com/${repo}/${br}/${fp}`, { headers })).text();
      const dst = path.join(out, repo.split("/")[1], fp);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.writeFileSync(dst, t);
      console.log(`  saved ${fp} (${t.split(/\r?\n/).length} lines, ${t.length} chars)`);
    }
    return;
  }
  console.log(`NOT FOUND: ${repo}`);
}

await Promise.all([pull("uxKero/badesign-skill"), pull("uxKero/anydesign")]);
