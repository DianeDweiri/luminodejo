const fs = require("fs");
const f = ["next.config.ts", "next.config.mjs", "next.config.js"].find((p) => fs.existsSync(p));
if (!f) { console.log("No next.config found."); process.exit(1); }
let s = fs.readFileSync(f, "utf8");
if (/bodySizeLimit/.test(s)) { console.log("Already set in " + f); process.exit(0); }
if (/experimental\s*:/.test(s)) { console.log("Your config already has an experimental block. Paste: cat " + f); process.exit(0); }
const re = /(const\s+nextConfig[^=]*=\s*\{)/;
if (!re.test(s)) { console.log("Couldn't find the config object. Paste: cat " + f); process.exit(0); }
s = s.replace(re, '$1\n  experimental: { serverActions: { bodySizeLimit: "3mb" } },');
fs.writeFileSync(f, s);
console.log("Patched " + f);
