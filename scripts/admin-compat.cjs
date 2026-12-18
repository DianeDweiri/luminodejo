const fs = require("fs");
const f = ["src/middleware.ts", "src/middleware.js"].find((p) => fs.existsSync(p));
if (!f) {
  console.log("No middleware found. Nothing to change.");
  process.exit(0);
}
let s = fs.readFileSync(f, "utf8");
console.log("Found " + f);
if (/admin/.test(s)) {
  console.log("It already mentions admin. Nothing to change.");
  process.exit(0);
}
const m = s.match(/matcher\s*:\s*\[?\s*["'`]([^"'`]*)["'`]/);
if (m && m[1].includes("(?!")) {
  const patched = m[1].replace("(?!", "(?!admin|");
  s = s.replace(m[1], patched);
  fs.writeFileSync(f, s);
  console.log("Patched the matcher so /admin is skipped:\n  " + m[1] + "\n  -> " + patched);
} else {
  console.log("Could not patch automatically. Run: cat " + f + "  and paste it here.");
}
