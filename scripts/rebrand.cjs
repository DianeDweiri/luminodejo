const fs = require("fs");

const edits = {
  "src/data/join.ts": [
    [`We turn the universe into something you can touch. Come build it with us.`,
     `We build AI that works beside people, never instead of them. Come build it with us.`],
    [`نحوّل الكون إلى شيء تستطيع لمسه. تعال وابنِه معنا.`,
     `نبني ذكاءً اصطناعياً بجانب الإنسان، لا مكانه. تعال وابنِه معنا.`],
    [`Our simulations are live and real people play with them.`,
     `Our tools and agents are live and real people use them.`],
    [`محاكياتنا تعمل فعلاً ويلعب بها أناس حقيقيون.`,
     `أدواتنا ووكلاؤنا تعمل فعلاً ويستخدمها أناس حقيقيون.`],
    [`We want to put the sky in everyone's hands. That means making astrophysics playable, building our tools in Arabic and English, and growing a team strong enough to carry Luminode from Jordan as far as it can go.`,
     `We build AI models and agents that solve real problems, and we use them to serve science. Our rule is simple: AI works beside people and never instead of them. We build in Arabic and English, and we are growing a team strong enough to carry Luminode from Jordan as far as it can go.`],
    [`Make science playable`, `AI beside people`],
    [`نريد أن نضع السماء بين يدي الجميع. أي أن نجعل الفيزياء الفلكية قابلة للّعب، وأن نبني أدواتنا بالعربية والإنجليزية، وأن ننمّي فريقاً قوياً يحمل لومينود من الأردن إلى أبعد ما يستطيع.`,
     `نبني نماذج ووكلاء ذكاء اصطناعي تحل مشاكل حقيقية، ونسخّرها لخدمة العلم. قاعدتنا بسيطة: الذكاء الاصطناعي يعمل بجانب الإنسان ولا يحلّ مكانه. نبني بالعربية والإنجليزية، وننمّي فريقاً قوياً يحمل لومينود من الأردن إلى أبعد ما يستطيع.`],
    [`اجعل العلم قابلاً للّعب`, `ذكاء بجانب الإنسان`],
    [`You build the website, the simulations and the tools behind them.`,
     `You build the website, the AI agents and the tools behind them.`],
    [`Build and fix features on the website and simulations`,
     `Build and fix features on the website and our tools`],
    [`أنت من يبني الموقع والمحاكيات والأدوات التي تقف خلفها.`,
     `أنت من يبني الموقع والوكلاء الأذكياء والأدوات التي تقف خلفها.`],
    [`بناء ميزات الموقع والمحاكيات وإصلاحها`, `بناء ميزات الموقع والأدوات وإصلاحها`],
    [`You bring intelligence to the platform: models, data and smart tools for learners.`,
     `You build the intelligence: models, agents and smart tools that help people.`],
    [`أنت من يضيف الذكاء إلى المنصة: نماذج وبيانات وأدوات ذكية للمتعلمين.`,
     `أنت من يبني الذكاء: نماذج ووكلاء وأدوات ذكية تساعد الناس.`],
    [`Check physics and astronomy before it goes live`, `Check the science before it goes live`],
    [`التدقيق في الفيزياء والفلك قبل النشر`, `التدقيق في العلم قبل النشر`],
  ],
  "src/components/Mission.tsx": [
    [`title: "Come play with the sky",`, `title: "Come build with us",`],
    [`text: "Join the crew, pick an event, or send us your idea.",`,
     `text: "AI beside people, never instead of them. Join the crew, pick an event, or send us your idea.",`],
    [`title: "تعال والعب مع السماء",`, `title: "تعال وابنِ معنا",`],
    [`text: "انضم إلى الفريق، أو اختر فعالية، أو أرسل لنا فكرتك.",`,
     `text: "ذكاء اصطناعي بجانب الإنسان، لا مكانه. انضم إلى الفريق، أو اختر فعالية، أو أرسل لنا فكرتك.",`],
  ],
  "src/components/NotFoundView.tsx": [
    [`This page drifted out of orbit. Even our simulations can't find it.`,
     `This page doesn't exist. Even our best model can't find it.`],
    [`Let's get you back to the stars.`, `Let's get you back on track.`],
    [`هذه الصفحة خرجت عن مدارها. حتى محاكياتنا لم تجدها.`,
     `هذه الصفحة غير موجودة. حتى أفضل نماذجنا لم تجدها.`],
    [`لنُعدك إلى النجوم.`, `لنُعدك إلى المسار الصحيح.`],
  ],
  "src/components/Stats.tsx": [
    [`{ n: "4", l: "Simulations" }`, `{ n: "1", l: "Rule: AI beside people" }`],
    [`{ n: "4", l: "محاكيات" }`, `{ n: "1", l: "قاعدة: ذكاء بجانب الإنسان" }`],
  ],
  "src/components/Ticker.tsx": [
    [`en: ["WHOOSH", "ECLIPSE", "BOOM", "STAR SWAP", "ZOOM", "MOON MODE", "POW", "SPACE LAB"],`,
     `en: ["MODELS", "POW!", "AGENTS", "BOOM!", "HUMANS FIRST", "ZOOM!", "SCIENCE", "WHAM!"],`],
    [`ar: ["ووش", "كسوف", "بوم", "تبديل النجوم", "زووم", "خسوف", "باو", "مختبر الفضاء"],`,
     `ar: ["نماذج", "باو!", "وكلاء", "بوم!", "الإنسان أولاً", "زووم!", "علم", "واو!"],`],
  ],
};

let skipped = 0;
for (const [file, pairs] of Object.entries(edits)) {
  if (!fs.existsSync(file)) { console.log("MISSING FILE: " + file); skipped++; continue; }
  let s = fs.readFileSync(file, "utf8");
  for (const [a, b] of pairs) {
    if (s.includes(b)) continue; // already done
    if (!s.includes(a)) { console.log("NOT FOUND in " + file + ": " + a.slice(0, 70)); skipped++; continue; }
    s = s.replace(a, () => b);
  }
  fs.writeFileSync(file, s);
}
console.log(skipped ? skipped + " edit(s) skipped. Paste the lines above here." : "All edits applied.");
