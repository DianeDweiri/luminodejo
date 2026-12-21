const fs = require("fs");
const f = "src/components/admin/AdminNav.tsx";
const lines = fs.readFileSync(f, "utf8").split("\n");
if (lines.some((l) => l.includes("/admin/projects"))) { console.log("Projects is already in the menu."); process.exit(0); }
const i = lines.findIndex((l) => l.includes("/admin/crew"));
if (i === -1) { console.log("No crew link found. Paste: cat " + f); process.exit(0); }
const t = lines[i].trim();
if (!/Crew/.test(t) || !/(\},?|\/>|<\/Link>|<\/a>)$/.test(t)) { console.log("The menu item spans several lines. Paste: cat " + f); process.exit(0); }
const copy = lines[i].replace(/\/admin\/crew/g, "/admin/projects").replace(/Crew/g, "Projects").replace(/crew/g, "projects");
lines.splice(i + 1, 0, copy);
fs.writeFileSync(f, lines.join("\n"));
console.log("Added Projects after Crew:\n" + copy);
