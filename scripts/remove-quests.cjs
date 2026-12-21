const fs = require("fs");
const f = "src/components/More.tsx";
let s = fs.readFileSync(f, "utf8");
const re = /\n\s*<section className=\{wrap\}>\s*<h2 className=\{heading\}>\{t\.questTitle\}<\/h2>[\s\S]*?<\/section>\n/;
if (!re.test(s)) {
  console.log("Side quests block not found (already removed?).");
  process.exit(0);
}
s = s.replace(re, "\n");
s = s.replace('import { ExternalLink, User } from "lucide-react";', 'import { User } from "lucide-react";');
fs.writeFileSync(f, s);
console.log("Removed the Side quests section from More.tsx");
