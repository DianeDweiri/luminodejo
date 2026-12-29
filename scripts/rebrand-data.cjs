const fs = require("fs");
const FILE = "src/data/data.ts";
let s = fs.readFileSync(FILE, "utf8");
const notes = [];

const others = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = d + "/" + e.name;
    if (e.isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(e.name) && p !== FILE) others.push(p);
  }
})("src");
const usedIn = (re) => others.filter((f) => re.test(fs.readFileSync(f, "utf8")));

function swap(a, b) {
  if (s.includes(b)) return;
  if (!s.includes(a)) { notes.push("NOT FOUND: " + a.slice(0, 60)); return; }
  s = s.split(a).join(b);
}

function drop(label, re, guard) {
  if (s.search(re) === -1) { notes.push("not found (already removed?): " + label); return false; }
  const users = usedIn(guard);
  if (users.length) { notes.push("KEPT " + label + ", still used in: " + users.join(", ")); return false; }
  s = s.replace(re, "");
  notes.push("removed " + label);
  return true;
}

// tagline and the speech bubble next to Diane
swap("Don't just read the universe. Play with it.", "AI beside people, never instead of them.");
swap("لا تكتفِ بالقراءة عن الكون، جرّبه", "ذكاء اصطناعي بجانب الإنسان، لا مكانه");
swap("Space is too exciting to only memorise!", "AI should help people, never replace them!");
swap("الفضاء أمتع من أن نحفظه فقط!", "الذكاء الاصطناعي يساعد الإنسان ولا يحلّ مكانه!");

// the story (first paragraph stays)
swap(
  "Astrophysics can feel far away and complicated. We think you understand it better when you can touch it: move a moon, swap a star, build a world.",
  "We build AI models and agents that solve real problems, with tools you can interact with and projects that serve science."
);
swap(
  "So we bring AI, code and creativity together, and turn big questions into experiments you can play with.",
  "Our rule is simple: AI stands beside people, never in their place. Every system we build keeps a human in charge."
);
swap(
  "قد تبدو الفيزياء الفلكية بعيدة ومعقدة. نؤمن أنك تفهمها أكثر حين تلمسها: حرّك قمراً، بدّل نجماً، ابنِ عالماً.",
  "نبني نماذج ووكلاء ذكاء اصطناعي تحل مشاكل حقيقية، وأدوات تفاعلية، ومشاريع تخدم العلم."
);
swap(
  "لذلك نجمع الذكاء الاصطناعي والبرمجة والإبداع، ونحوّل الأسئلة الكبيرة إلى تجارب تلعب بها.",
  "قاعدتنا بسيطة: الذكاء الاصطناعي بجانب الإنسان، لا مكانه. كل نظام نبنيه يبقي الإنسان هو صاحب القرار."
);

// Abbas
swap("where artificial intelligence meets space and astronomy.", "where artificial intelligence meets real-world problems.");
swap("حيث يلتقي الذكاء الاصطناعي بالفضاء والفلك.", "حيث يلتقي الذكاء الاصطناعي بمشاكل العالم الحقيقي.");

// old content that the Projects section replaced
if (drop("old chapters (Page 2 to 5)", /\n    chapters: \[\n[\s\S]*?\n    \],/g, /\bchapters\b/)) {
  s = s.replace(/\nconst lab = [^\n]*\n/, "\n");
}
drop("old side quests", /\n    questTitle: "[^"]*",\n    quests: \[\n[\s\S]*?\n    \],/g, /\bquests\b|\bquestTitle\b/);
drop(
  "sample and stargazing events (events now live in the database)",
  /\n\/\/ SAMPLE event[^\n]*\nexport const events = \[\n[\s\S]*?\n\];\n/,
  /import\s*(?:type\s*)?\{[^}]*\bevents\b[^}]*\}\s*from\s*["']@\/data\/data["']/
);

fs.writeFileSync(FILE, s);
console.log(notes.length ? notes.join("\n") : "Everything applied.");
