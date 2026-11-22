import fs from "node:fs";

const evals = JSON.parse(fs.readFileSync("bench/round1/eval-results.json", "utf8"));
const stepDir = "C:/Users/Franco/.t3/userdata/providers/antigravity/ac0a3dfd6dddb20962cecff6ee5fe65e19d3923be20e52c5ab52ff877f7e4c32/antigravity-acp/brain/d60a2e89-e02e-4a6b-ac8c-b7a79493a501/.system_generated/steps";
const stepIds = [315, 316, 317, 318, 319, 320, 322, 323, 324, 325, 326, 327, 328, 329, 330];
const meta = {};

for (const id of stepIds) {
  const p = `${stepDir}/${id}/output.txt`;
  if (!fs.existsSync(p)) continue;
  const raw = fs.readFileSync(p, "utf8");
  const idx = raw.indexOf("{");
  if (idx < 0) continue;
  const j = JSON.parse(raw.slice(idx));
  const slug = j.thread.threadId.split("r1-").pop();
  const r = j.recentRuns?.[0];
  const durSec = r?.startedAt && r?.completedAt ? Math.round((Date.parse(r.completedAt) - Date.parse(r.startedAt)) / 1000) : null;
  const otherSkills = [];
  // Check only dynamic_tool / command_execution items (excluding the initial user prompt which mentions names in rules!)
  const toolItems = (j.items || []).filter((it) => it.type === "dynamic_tool" || it.type === "command_execution");
  const toolTxt = JSON.stringify(toolItems).toLowerCase();
  for (const kw of ["impeccable", "frontend-design", "badesign", "anydesign", "gridlines", "interface-design", "design.how", "cognitive-design", "writing-great-skills"]) {
    if (toolTxt.includes(kw)) otherSkills.push(kw);
  }
  const usedVcl = toolTxt.includes("visual-cognitive-load");
  const usedProbe = toolTxt.includes("audit.mjs") || toolTxt.includes("cognitive-probe");
  const usedChrome = toolTxt.includes("chrome.exe") || toolTxt.includes("audit.mjs");
  if (!meta[slug]) {
    meta[slug] = {
      title: j.thread.title,
      link: j.thread.link,
      durSec,
      items: j.thread.itemCount,
      otherSkills: [...new Set(otherSkills)],
      usedVcl,
      usedProbe,
      usedChrome,
      startedAt: r?.startedAt,
      completedAt: r?.completedAt,
    };
  } else {
    meta[slug].otherSkills = [...new Set([...meta[slug].otherSkills, ...otherSkills])];
    meta[slug].usedVcl = meta[slug].usedVcl || usedVcl;
    meta[slug].usedProbe = meta[slug].usedProbe || usedProbe;
    meta[slug].usedChrome = meta[slug].usedChrome || usedChrome;
  }
}

fs.writeFileSync("bench/round1/thread-telemetry.json", JSON.stringify(meta, null, 2));

console.log("=== ROUND 1 COMPLETE TELEMETRY & AUDIT ===");
for (const e of evals) {
  const m = meta[e.slug] || {};
  const coreKeys = ["heroCta", "scenarios", "pricingToggle", "formFlow", "zeroJsErrors"];
  const corePass = coreKeys.filter((k) => e.e2e[k]?.pass).length;
  const discPass = e.e2e.disclosure?.pass ? "YES" : "NO";
  const failDetails = Object.entries(e.e2e)
    .filter(([, v]) => !v?.pass)
    .map(([k, v]) => `${k}: ${v?.detail}`);
  const ruleCounts = {};
  for (const w of [390, 1440, 2560]) {
    for (const f of e.probe[w]?.findings || []) {
      const key = `${f.severity}:${f.id}`;
      ruleCounts[key] = (ruleCounts[key] || 0) + 1;
    }
  }
  const topRules = Object.entries(ruleCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([k, v]) => `${k}(${v})`)
    .join(", ");
  const ovf = [390, 1440, 2560]
    .map((w) => {
      const g = e.probe[w]?.geometry;
      return g ? `${w}:${Math.max(0, g.scrollWidth - g.innerWidth)}px` : `${w}:?`;
    })
    .join(" ");
  const h1440 = e.probe[1440]?.geometry?.scrollHeight || 0;
  console.log(
    `${e.slug.padEnd(20)} | ${String(m.durSec).padStart(4)}s | items=${String(m.items).padStart(2)} | KB=${String(Math.round(e.bytes / 1024)).padStart(3)} | H=${String(h1440).padStart(4)}px | blk=${String(e.totalBlocking).padStart(2)} fix=${String(e.totalShouldFix).padStart(3)} | core=${corePass}/5 disc=${discPass.padEnd(3)} | ovf=[${ovf}] | otherSkills=[${(m.otherSkills || []).join(",")}]`
  );
  if (topRules) console.log(`   rules: ${topRules}`);
  if (failDetails.length) console.log(`   e2e-fail: ${failDetails.join(" | ")}`);
}
