export const languages = ["en", "ar"] as const;
export type Lang = (typeof languages)[number];

const lab = "https://luminodelabs.space/en"; // replace with each direct link

export const data = {
  en: {
    title: "Luminode: Issue #1", brand: "LUMINODE", issue: "ISSUE #1",
    tagline: "Don't just read the universe. Play with it.",
    open: "Open the issue", next: "Next page", page: "Page",
    theme: "Switch light or dark mode", switchTo: "العربية",
    originTitle: "Why we started",
    bubble: "Space is too exciting to only memorise!",
    campus: "Big ideas start with a conversation.",
    jordan: "Made in Jordan, since August 2025.",
    chapters: [
      { title: "Chase the shadow", text: "Drag the Moon along its orbit and watch a solar eclipse form.", sfx: "WHOOSH!", button: "Launch Eclipse Simulator", url: lab },
      { title: "The Moon turns red", text: "Change the conditions and see how a lunar eclipse happens.", sfx: "WOW!", button: "Launch Lunar Eclipse", url: lab },
      { title: "What if the Sun became a black hole?", text: "Swap our star for a black hole or a neutron star and watch gravity react.", sfx: "ZWOOP!", button: "Launch Star Swap", url: lab },
      { title: "Build your own world", text: "Create a space object and learn how different ones are formed.", sfx: "BOOM!", button: "Open the Space Object Lab", url: lab },
    ],
  },
  ar: {
    title: "لومينود: العدد الأول", brand: "لومينود", issue: "العدد الأول",
    tagline: "لا تكتفِ بالقراءة عن الكون، جرّبه",
    open: "افتح العدد", next: "الصفحة التالية", page: "صفحة",
    theme: "التبديل بين الوضع الفاتح والداكن", switchTo: "English",
    originTitle: "لماذا بدأنا",
    bubble: "الفضاء أمتع من أن نحفظه فقط!",
    campus: "الأفكار الكبيرة تبدأ بحديث.",
    jordan: "صُنع في الأردن، منذ آب 2025.",
    chapters: [
      { title: "طارد الظل", text: "اسحب القمر على مداره وشاهد كسوف الشمس يتشكّل.", sfx: "ووش!", button: "شغّل محاكي الكسوف", url: lab },
      { title: "القمر يصبح أحمر", text: "غيّر الظروف واكتشف كيف يحدث خسوف القمر.", sfx: "واو!", button: "شغّل خسوف القمر", url: lab },
      { title: "ماذا لو صارت الشمس ثقباً أسود؟", text: "استبدل نجمنا بثقب أسود أو نجم نيوتروني وراقب تأثير الجاذبية.", sfx: "زووم!", button: "شغّل تبديل النجوم", url: lab },
      { title: "ابنِ عالمك", text: "اصنع جرماً فضائياً وتعلّم كيف تتشكّل الأجرام المختلفة.", sfx: "بوم!", button: "افتح مختبر الأجرام", url: lab },
    ],
  },
};

const email = "luminodejo@gmail.com";

export const extra = {
  en: {
    nameTitle: "What's in a name?",
    name: "LUMI is light. NODE is connection. Ideas, AI, code and creativity linking up to make things that are simple, beautiful, fast and useful.",
    crewTitle: "Meet the crew",
    crew: [
      { img: "diane", name: "Diane Dweiri", role: "Founder & AI Lead", bio: "Turns ambitious ideas into real technology. Builds machine learning and deep learning solutions and websites, and leads the team." },
      { img: "layan", name: "Layan Alabbadi", role: "Founder & Operations Lead", bio: "Turns ideas into plans that happen. A software engineering background, with a talent for organising and keeping everyone aligned." },
      { img: "abbas", name: "Abbas Mohammed Al-Mokhtafi", role: "Co-Leader & Technology Lead", bio: "Shapes the technical direction, where artificial intelligence meets space and astronomy." },
      { img: "fathi", name: "Fathi Saleh", role: "Social Media Specialist", bio: "Creates content that helps our ideas reach the right people." },
    ],
    questTitle: "Side quests",
    quests: [
      { title: "Orions Community", text: "For everyone who looks up: track tonight's sky, share discoveries and log your observations.", button: "Visit Orions", url: "https://orion-s.space" },
      { title: "Physics Laboratory", text: "Lab 02: twelve hands-on experiments, from pendulums and collisions to lenses.", button: "Enter the lab", url: "https://luminodelabs.space/en" },
    ],
    endTitle: "To be continued...",
    end: "The next issue needs curious people. Got an idea or a question? Write to us.",
    write: "Email the crew",
    email,
  },
  ar: {
    nameTitle: "ما معنى الاسم؟",
    name: "«لومي» تعني الضوء، و«نود» تعني العقدة المتصلة. أفكار وذكاء اصطناعي وبرمجة وإبداع تلتقي لصنع أشياء بسيطة وجميلة وسريعة ومفيدة.",
    crewTitle: "تعرّف على الفريق",
    crew: [
      { img: "diane", name: "ديان الدويري", role: "المؤسِّسة وقائدة الذكاء الاصطناعي", bio: "تحوّل الأفكار الطموحة إلى تقنية حقيقية، وتبني حلول تعلّم الآلة والتعلّم العميق والمواقع، وتقود الفريق." },
      { img: "layan", name: "ليان العبادي", role: "مؤسِّسة وقائدة العمليات", bio: "تحوّل الأفكار إلى خطط تتحقق، بخلفية في هندسة البرمجيات وموهبة في التنظيم والتنسيق." },
      { img: "abbas", name: "عباس محمد المختفي", role: "قائد مشارك وقائد التقنية", bio: "يرسم التوجه التقني حيث يلتقي الذكاء الاصطناعي بالفضاء والفلك." },
      { img: "fathi", name: "فتحي صالح", role: "أخصائي التواصل الاجتماعي", bio: "يصنع محتوى يوصل أفكارنا إلى الناس المناسبين." },
    ],
    questTitle: "مهمات جانبية",
    quests: [
      { title: "مجتمع أوريونز", text: "لكل من يرفع نظره إلى السماء: تابع سماء الليلة وشارك اكتشافاتك وسجّل أرصادك.", button: "زر أوريونز", url: "https://orion-s.space" },
      { title: "مختبر الفيزياء", text: "المختبر 02: اثنتا عشرة تجربة عملية، من البندول والتصادمات إلى العدسات.", button: "ادخل المختبر", url: "https://luminodelabs.space/en" },
    ],
    endTitle: "يتبع...",
    end: "العدد القادم يحتاج إلى أصحاب الفضول. عندك فكرة أو سؤال؟ راسلنا.",
    write: "راسل الفريق",
    email,
  },
};

export const voice = {
  en: {
    story: [
      "Luminode began in August 2025, and I wanted it to be more than a website or a company.",
      "Astrophysics can feel far away and complicated. We think you understand it better when you can touch it: move a moon, swap a star, build a world.",
      "So we bring AI, code and creativity together, and turn big questions into experiments you can play with.",
    ],
    crew: {
      diane: "I love turning ambitious ideas into real technology. I lead the team, build AI models and make websites.",
      layan: "I turn our ideas into plans that happen. Software engineering is my background, keeping us aligned is my thing.",
      abbas: "I shape our technical direction, where artificial intelligence meets space and astronomy.",
      mohamed: "I study physics, and I check the science before it reaches you.",
      fathi: "I make the content that helps our ideas find their people.",
    },
    eventsTitle: "Events", register: "Save my spot", name: "Full name", emailLabel: "Email", phone: "Phone",
    privacy: "We use these details only to organise this event.",
    done: "You're in! See you there.", fail: "Something went wrong. Check your details and try again.",
  },
  ar: {
    story: [
      "بدأت لومينود في آب 2025، وأردتها أن تكون أكثر من موقع أو شركة.",
      "قد تبدو الفيزياء الفلكية بعيدة ومعقدة. نؤمن أنك تفهمها أكثر حين تلمسها: حرّك قمراً، بدّل نجماً، ابنِ عالماً.",
      "لذلك نجمع الذكاء الاصطناعي والبرمجة والإبداع، ونحوّل الأسئلة الكبيرة إلى تجارب تلعب بها.",
    ],
    crew: {
      diane: "أحب تحويل الأفكار الطموحة إلى تقنية حقيقية. أقود الفريق وأبني نماذج الذكاء الاصطناعي والمواقع.",
      layan: "أحوّل أفكارنا إلى خطط تتحقق. خلفيتي هندسة البرمجيات، وشغفي أن نبقى على اتجاه واحد.",
      abbas: "أرسم توجهنا التقني حيث يلتقي الذكاء الاصطناعي بالفضاء والفلك.",
      mohamed: "أدرس الفيزياء، وأدقق العلم قبل أن يصل إليكم.",
      fathi: "أصنع المحتوى الذي يوصل أفكارنا إلى أصحابها.",
    },
    eventsTitle: "الفعاليات", register: "احجز مكاني", name: "الاسم الكامل", emailLabel: "البريد الإلكتروني", phone: "الهاتف",
    privacy: "نستخدم هذه البيانات لتنظيم هذه الفعالية فقط.",
    done: "تم تسجيلك! نراك هناك.", fail: "حدث خطأ. تأكد من بياناتك وحاول مجدداً.",
  },
};

// SAMPLE event: replace before going live
export const events = [
  {
    id: "sample",
    en: { title: "Sample event", date: "Date to be announced", place: "Amman", text: "Your event description goes here." },
    ar: { title: "فعالية تجريبية", date: "الموعد يُعلن لاحقاً", place: "عمّان", text: "وصف الفعالية هنا." },
  },
  {
    id: "stargazing-night",
    en: { title: "Stargazing Night", date: "Sat 16 Jan, 7 PM", place: "Amman", text: "Telescopes, live simulations and hot chocolate." },
    ar: { title: "ليلة رصد النجوم", date: "السبت 16 كانون الثاني، 7 م", place: "عمّان", text: "تلسكوبات ومحاكاة مباشرة وشوكولاتة ساخنة." },
  },
];
