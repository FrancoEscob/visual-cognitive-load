import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("research_cache");
const headers = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" };

async function getJson(url) {
  const r = await fetch(url, { headers });
  if (!r.ok) return { err: r.status, url };
  return r.json();
}

async function getText(url) {
  const r = await fetch(url, { headers });
  if (!r.ok) return null;
  return r.text();
}

async function main() {
  console.log("=== Parent tweet pritamux/2124157134212673722 ===");
  const t = await getJson("https://api.fxtwitter.com/pritamux/status/2124157134212673722");
  console.log(JSON.stringify(t?.tweet ? {
    text: t.tweet.text,
    created_at: t.tweet.created_at,
    likes: t.tweet.likes,
    bookmarks: t.tweet.bookmarks,
    views: t.tweet.views,
    replying_to_status: t.tweet.replying_to_status,
    media: t.tweet.media,
  } : t, null, 2));

  console.log("\n=== Repo pritamux/gridlines ===");
  for (const branch of ["main", "master"]) {
    const tree = await getJson(`https://api.github.com/repos/pritamux/gridlines/git/trees/${branch}?recursive=1`);
    if (tree.tree) {
      console.log("Branch:", branch);
      const files = tree.tree.filter(f => f.type === "blob").map(f => f.path);
      console.log("Files:", files);
      for (const fp of files) {
        if (/\.(md|json|js|ts|py|txt)$/i.test(fp)) {
          const txt = await getText(`https://raw.githubusercontent.com/pritamux/gridlines/${branch}/${fp}`);
          if (txt) {
            const dst = path.join(outDir, "gridlines", fp);
            fs.mkdirSync(path.dirname(dst), { recursive: true });
            fs.writeFileSync(dst, txt);
            console.log(`--- gridlines/${fp} (${txt.length} chars) ---`);
            console.log(txt.slice(0, 4000));
          }
        }
      }
      break;
    }
  }

  console.log("\n=== Repo lyndonkl/claude skills/cognitive-design ===");
  const cogDir = await getJson("https://api.github.com/repos/lyndonkl/claude/contents/skills/cognitive-design?ref=8ad8952e280809bdb120330715e6139d07ac91a2");
  console.log("Dir listing:", Array.isArray(cogDir) ? cogDir.map(x => `${x.type}:${x.path}`) : cogDir);
  if (Array.isArray(cogDir)) {
    async function walk(items) {
      for (const item of items) {
        if (item.type === "file") {
          const txt = await getText(item.download_url);
          if (txt) {
            const dst = path.join(outDir, "lyndonkl_cognitive", item.path);
            fs.mkdirSync(path.dirname(dst), { recursive: true });
            fs.writeFileSync(dst, txt);
            console.log(`Saved ${item.path} (${txt.length} chars)`);
          }
        } else if (item.type === "dir") {
          const sub = await getJson(item.url);
          if (Array.isArray(sub)) await walk(sub);
        }
      }
    }
    await walk(cogDir);
  }
}

main();
