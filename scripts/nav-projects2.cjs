const fs = require("fs");
const f = "src/components/admin/AdminNav.tsx";
const src = fs.readFileSync(f, "utf8");
if (src.includes("/admin/projects")) { console.log("Projects is already in the menu."); process.exit(0); }

const lines = src.split("\n");
const fail = (why) => {
  console.log("Couldn't patch automatically (" + why + "). Paste everything below this line:\n-----\n" + src);
  process.exit(0);
};

const i = lines.findIndex((l) => l.includes("/admin/crew"));
if (i === -1) fail("no crew link found");

const t = (n) => lines[n].trim();
let start = i;
let end = i;
if (!/^(\{.*\},?|<(Link|a)\b.*(<\/(Link|a)>|\/>))$/.test(t(i))) {
  while (start > 0 && !/^(\{|<(Link|a)\b)/.test(t(start))) start--;
  while (end < lines.length - 1 && !/^(\},?|\/>|<\/(Link|a)>)/.test(t(end))) end++;
}

const block = lines.slice(start, end + 1);
const text = block.join("\n");
if (block.length > 12 || !/crew/i.test(text) || (text.match(/\/admin\//g) || []).length !== 1) {
  fail("the Crew item has an unexpected shape");
}

const copy = block.map((l) =>
  l.replace(/\/admin\/crew/g, "/admin/projects").replace(/Crew/g, "Projects").replace(/crew/g, "projects")
);
lines.splice(end + 1, 0, ...copy);
fs.writeFileSync(f, lines.join("\n"));
console.log("Added Projects right after Crew:\n" + copy.join("\n"));
