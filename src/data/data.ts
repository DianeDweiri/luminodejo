export const languages = ["en", "ar"] as const;
export type Lang = (typeof languages)[number];


export const data = {
  en: {
    title: "Luminode: Issue #1", brand: "LUMINODE", issue: "ISSUE #1",
    tagline: "AI beside people, never instead of them.",
    open: "Open the issue", next: "Next page", page: "Page",
    theme: "Switch light or dark mode", switchTo: "العربية",
    originTitle: "Why we started",
    bubble: "AI should help people, never replace them!",
    campus: "Big ideas start with a conversation.",
    jordan: "Made in Jordan, since August 2025.",
  },
  ar: {
    title: "لومينود: العدد الأول", brand: "لومينود", issue: "العدد الأول",
    tagline: "ذكاء اصطناعي بجانب الإنسان، لا مكانه",
    open: "افتح العدد", next: "الصفحة التالية", page: "صفحة",
    theme: "التبديل بين الوضع الفاتح والداكن", switchTo: "English",
    originTitle: "لماذا بدأنا",
    bubble: "الذكاء الاصطناعي يساعد الإنسان ولا يحلّ مكانه!",
    campus: "الأفكار الكبيرة تبدأ بحديث.",
    jordan: "صُنع في الأردن، منذ آب 2025.",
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
      { img: "abbas", name: "Abbas Mohammed Al-Mokhtafi", role: "Co-Leader & Technology Lead", bio: "Shapes the technical direction, where artificial intelligence meets real-world problems." },
      { img: "fathi", name: "Fathi Saleh", role: "Social Media Specialist", bio: "Creates content that helps our ideas reach the right people." },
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
      { img: "abbas", name: "عباس محمد المختفي", role: "قائد مشارك وقائد التقنية", bio: "يرسم التوجه التقني حيث يلتقي الذكاء الاصطناعي بمشاكل العالم الحقيقي." },
      { img: "fathi", name: "فتحي صالح", role: "أخصائي التواصل الاجتماعي", bio: "يصنع محتوى يوصل أفكارنا إلى الناس المناسبين." },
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
      "We build AI models and agents that solve real problems, with tools you can interact with and projects that serve science.",
      "Our rule is simple: AI stands beside people, never in their place. Every system we build keeps a human in charge.",
    ],
    crew: {
      diane: "I love turning ambitious ideas into real technology. I lead the team, build AI models and make websites.",
      layan: "I turn our ideas into plans that happen. Software engineering is my background, keeping us aligned is my thing.",
      abbas: "I shape our technical direction, where artificial intelligence meets real-world problems.",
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
      "نبني نماذج ووكلاء ذكاء اصطناعي تحل مشاكل حقيقية، وأدوات تفاعلية، ومشاريع تخدم العلم.",
      "قاعدتنا بسيطة: الذكاء الاصطناعي بجانب الإنسان، لا مكانه. كل نظام نبنيه يبقي الإنسان هو صاحب القرار.",
    ],
    crew: {
      diane: "أحب تحويل الأفكار الطموحة إلى تقنية حقيقية. أقود الفريق وأبني نماذج الذكاء الاصطناعي والمواقع.",
      layan: "أحوّل أفكارنا إلى خطط تتحقق. خلفيتي هندسة البرمجيات، وشغفي أن نبقى على اتجاه واحد.",
      abbas: "أرسم توجهنا التقني حيث يلتقي الذكاء الاصطناعي بمشاكل العالم الحقيقي.",
      mohamed: "أدرس الفيزياء، وأدقق العلم قبل أن يصل إليكم.",
      fathi: "أصنع المحتوى الذي يوصل أفكارنا إلى أصحابها.",
    },
    eventsTitle: "الفعاليات", register: "احجز مكاني", name: "الاسم الكامل", emailLabel: "البريد الإلكتروني", phone: "الهاتف",
    privacy: "نستخدم هذه البيانات لتنظيم هذه الفعالية فقط.",
    done: "تم تسجيلك! نراك هناك.", fail: "حدث خطأ. تأكد من بياناتك وحاول مجدداً.",
  },
};
