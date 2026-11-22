import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("research_cache");
fs.mkdirSync(outDir, { recursive: true });

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  "Accept-Language": "en-US,en;q=0.9,es;q=0.8",
};

async function get(url, bin = false) {
  try {
    const res = await fetch(url, { headers, redirect: "follow" });
    const ct = res.headers.get("content-type") || "";
    const body = bin ? Buffer.from(await res.arrayBuffer()) : await res.text();
    return { status: res.status, ct, body, url: res.url };
  } catch (e) {
    return { status: "ERR", ct: String(e), body: null, url };
  }
}

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

async function main() {
  console.log("=== 1. X / pritamux (2124157134627909707) ===");
  for (const u of [
    "https://api.fxtwitter.com/pritamux/status/2124157134627909707",
    "https://api.vxtwitter.com/pritamux/status/2124157134627909707",
    "https://cdn.syndication.twimg.com/tweet-result?id=2124157134627909707&lang=en&token=a",
    "https://publish.twitter.com/oembed?url=https://x.com/pritamux/status/2124157134627909707",
  ]) {
    const r = await get(u);
    console.log("URL:", u, "STATUS:", r.status, "CT:", r.ct.slice(0, 60));
    if (r.body && r.status === 200) {
      fs.writeFileSync(path.join(outDir, "tweet_pritamux.json"), r.body);
      console.log(r.body.slice(0, 4000));
      break;
    } else if (r.body) {
      console.log("ERR BODY:", r.body.slice(0, 400));
    }
  }

  console.log("\n=== 2. MCP Market (cognitive-design-principles) ===");
  for (const u of [
    "https://mcpmarket.com/tools/skills/cognitive-design-principles",
    "https://mcpmarket.com/es/tools/skills/cognitive-design-principles",
  ]) {
    const r = await get(u);
    console.log("URL:", u, "STATUS:", r.status, "FINAL:", r.url);
    if (r.body && r.status === 200) {
      fs.writeFileSync(path.join(outDir, "mcpmarket.html"), r.body);
      const gh = [...new Set(r.body.match(/https?:\/\/github\.com\/[A-Za-z0-9_.\-\/]+/g) || [])];
      console.log("GitHub links:", gh.slice(0, 20));
      console.log("TEXT:", stripHtml(r.body).slice(0, 4000));
      break;
    }
  }

  console.log("\n=== 3. NN/g (4-principles-reduce-cognitive-load) ===");
  {
    const r = await get("https://www.nngroup.com/articles/4-principles-reduce-cognitive-load/");
    console.log("STATUS:", r.status, "CT:", r.ct.slice(0, 60));
    if (r.body && r.status === 200) {
      const m = r.body.match(/<article[\s\S]*?<\/article>/i);
      const txt = stripHtml(m ? m[0] : r.body);
      fs.writeFileSync(path.join(outDir, "nngroup.txt"), txt);
      console.log("LEN:", txt.length);
      console.log("TEXT:", txt.slice(0, 3500));
    }
  }

  console.log("\n=== 4. Medium (heshan.design) ===");
  {
    const r = await get("https://medium.com/@heshan.design/cognitive-load-explained-for-designers-f1e761b3a0db");
    console.log("STATUS:", r.status, "CT:", r.ct.slice(0, 60));
    if (r.body) {
      const txt = stripHtml(r.body);
      fs.writeFileSync(path.join(outDir, "medium.txt"), txt);
      console.log("LEN:", txt.length, "SNIPPET:", txt.slice(0, 2000));
    }
  }

  console.log("\n=== 5. DRS PDF (article=3426) ===");
  {
    const r = await get("https://dl.designresearchsociety.org/cgi/viewcontent.cgi?article=3426&context=drs-conference-papers", true);
    console.log("STATUS:", r.status, "CT:", r.ct, "BYTES:", r.body ? r.body.length : 0);
    if (r.body && r.body.subarray(0, 4).toString() === "%PDF") {
      const pdfPath = path.join(outDir, "drs_3426.pdf");
      fs.writeFileSync(pdfPath, r.body);
      console.log("SAVED PDF:", pdfPath);
    } else if (r.body) {
      console.log("NON-PDF SNIPPET:", r.body.toString("utf8", 0, 500));
    }
  }
}

main();
