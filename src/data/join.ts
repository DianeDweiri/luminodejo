import type { Lang } from "@/data/data";

export const roleIds = ["media", "code", "ai", "marketing", "community", "science"] as const;
export type RoleId = (typeof roleIds)[number];
export type IconKey = "camera" | "laptop" | "brain" | "megaphone" | "lightbulb" | "telescope";

type RoleText = { title: string; blurb: string; does: string[]; expect: string[] };
export type Role = { id: RoleId; icon: IconKey; en: RoleText; ar: RoleText };

export const roles: Role[] = [
  {
    id: "media",
    icon: "camera",
    en: {
      title: "Media & Design",
      blurb: "You give Luminode its face: visuals, illustrations, video and the comic look you see here.",
      does: [
        "Design posts, posters, illustrations and event visuals",
        "Shoot and edit short videos and photos",
        "Keep every visual in the Luminode style",
      ],
      expect: [
        "Deliver drafts on the agreed date, not just ideas",
        "Take feedback and revise without drama",
        "Share source files so others can reuse your work",
      ],
    },
    ar: {
      title: "الإعلام والتصميم",
      blurb: "أنت وجه لومينود: الصور والرسوم والفيديو وأسلوب الكوميك الذي تراه هنا.",
      does: [
        "تصميم منشورات وملصقات ورسومات وصور للفعاليات",
        "تصوير ومونتاج مقاطع قصيرة وصور",
        "الحفاظ على هوية لومينود البصرية في كل شيء",
      ],
      expect: [
        "تسليم المسودات في الموعد المتفق عليه، لا الأفكار فقط",
        "تقبّل الملاحظات والتعديل عليها بروح طيبة",
        "مشاركة الملفات المصدرية ليستفيد منها غيرك",
      ],
    },
  },
  {
    id: "code",
    icon: "laptop",
    en: {
      title: "Programming",
      blurb: "You build the website, the AI agents and the tools behind them.",
      does: [
        "Build and fix features on the website and our tools",
        "Write clean code and review each other's work",
        "Work in Git: branches, pull requests, small steps",
      ],
      expect: [
        "Know the basics of your stack before you start (web, Python or similar)",
        "Commit regularly and explain your changes",
        "Say early when you are stuck, not on deadline day",
      ],
    },
    ar: {
      title: "البرمجة",
      blurb: "أنت من يبني الموقع والوكلاء الأذكياء والأدوات التي تقف خلفها.",
      does: [
        "بناء ميزات الموقع والأدوات وإصلاحها",
        "كتابة شيفرة نظيفة ومراجعة أعمال بعضنا",
        "العمل مع Git: فروع وطلبات دمج وخطوات صغيرة",
      ],
      expect: [
        "معرفة أساسيات تقنيتك قبل أن تبدأ (ويب أو بايثون أو ما يشبههما)",
        "رفع التغييرات بانتظام وشرحها",
        "قول إنك عالق مبكراً، لا في يوم التسليم",
      ],
    },
  },
  {
    id: "ai",
    icon: "brain",
    en: {
      title: "AI & Computer Science",
      blurb: "You build the intelligence: models, agents and smart tools that help people.",
      does: [
        "Prototype AI features, from chatbots to data tools",
        "Clean data, train and test models, document results",
        "Research what is possible and tell the team honestly",
      ],
      expect: [
        "Be honest about what works and what doesn't",
        "Document your experiments so others can follow",
        "Respect privacy and never use data without permission",
      ],
    },
    ar: {
      title: "الذكاء الاصطناعي وعلوم الحاسوب",
      blurb: "أنت من يبني الذكاء: نماذج ووكلاء وأدوات ذكية تساعد الناس.",
      does: [
        "بناء نماذج أولية لميزات ذكية، من المحادثة إلى أدوات البيانات",
        "تنظيف البيانات وتدريب النماذج واختبارها وتوثيق النتائج",
        "البحث فيما هو ممكن وإخبار الفريق بالحقيقة",
      ],
      expect: [
        "الصدق في ما ينجح وما لا ينجح",
        "توثيق تجاربك ليتمكن غيرك من متابعتها",
        "احترام الخصوصية وعدم استخدام بيانات دون إذن",
      ],
    },
  },
  {
    id: "marketing",
    icon: "megaphone",
    en: {
      title: "Marketing & Outreach",
      blurb: "You make sure the right people find Luminode and want to be part of it.",
      does: [
        "Plan campaigns and run our social channels",
        "Find partners, schools and events to work with",
        "Write announcements and follow up with people",
      ],
      expect: [
        "Post on schedule and track what works",
        "Represent Luminode politely in every message",
        "Bring numbers and ideas to every meeting",
      ],
    },
    ar: {
      title: "التسويق والتواصل",
      blurb: "أنت من يوصل لومينود إلى الأشخاص المناسبين ويجعلهم يرغبون بالانضمام.",
      does: [
        "تخطيط الحملات وإدارة صفحاتنا",
        "البحث عن شركاء ومدارس وفعاليات للتعاون معها",
        "كتابة الإعلانات والمتابعة مع الناس",
      ],
      expect: [
        "النشر في الموعد ومتابعة ما ينجح",
        "تمثيل لومينود بأدب في كل رسالة",
        "إحضار أرقام وأفكار إلى كل اجتماع",
      ],
    },
  },
  {
    id: "community",
    icon: "lightbulb",
    en: {
      title: "Ideas & Community",
      blurb: "You keep the team alive: you collect ideas, plan activities and keep the energy up.",
      does: [
        "Collect and sort ideas from everyone on the team",
        "Plan team challenges, game nights and celebrations",
        "Check in on members and help the quiet ones join in",
      ],
      expect: [
        "Be reliable and warm: people count on you",
        "Turn ideas into plans with owners and dates",
        "Tell the leads early when someone struggles",
      ],
    },
    ar: {
      title: "الأفكار والمجتمع",
      blurb: "أنت من يُبقي الفريق حياً: تجمع الأفكار وتنظّم الأنشطة وتحافظ على الحماس.",
      does: [
        "جمع أفكار الجميع وترتيبها",
        "تنظيم تحديات وجلسات لعب واحتفالات للفريق",
        "الاطمئنان على الأعضاء ومساعدة الهادئين على المشاركة",
      ],
      expect: [
        "أن تكون موثوقاً ودافئاً ليعتمد عليك الناس",
        "تحويل الأفكار إلى خطط لها مسؤولون ومواعيد",
        "إخبار القادة مبكراً حين يتعثر أحد",
      ],
    },
  },
  {
    id: "science",
    icon: "telescope",
    en: {
      title: "Science & Content",
      blurb: "You make sure what we show is correct, and that people understand it.",
      does: [
        "Check the science before it goes live",
        "Write explainers, captions and short articles",
        "Turn hard ideas into simple stories",
      ],
      expect: [
        "Cite your sources and fix mistakes quickly",
        "Write in clear Arabic and English where you can",
        "Never publish something you haven't checked",
      ],
    },
    ar: {
      title: "العلوم والمحتوى",
      blurb: "أنت من يضمن صحة ما نعرضه، وأن يفهمه الناس.",
      does: [
        "التدقيق في العلم قبل النشر",
        "كتابة الشروحات والتعليقات والمقالات القصيرة",
        "تحويل الأفكار الصعبة إلى قصص بسيطة",
      ],
      expect: [
        "ذكر مصادرك وتصحيح الأخطاء بسرعة",
        "الكتابة بعربية وإنجليزية واضحتين قدر الإمكان",
        "ألا تنشر شيئاً لم تتحقق منه",
      ],
    },
  },
];

export const joinCopy = {
  en: {
    back: "Back to Luminode",
    hero: {
      kicker: "NOW RECRUITING",
      title1: "JOIN",
      title2: "LUMINODE",
      sub: "We build AI that works beside people, never instead of them. Come build it with us.",
      teams: "See the teams",
      apply: "Apply now",
      burst: "JOIN US!",
    },
    why: {
      kicker: "WHY US",
      title: "Why join us?",
      items: [
        { t: "Build things people use", d: "Our tools and agents are live and real people use them. Your work ships, it does not sit in a folder." },
        { t: "Learn by doing", d: "Work next to students and builders in AI, code, design and science. Ask, try, break things, fix them." },
        { t: "A team that shows up", d: "No lone heroes here. We plan together, help each other and celebrate the wins." },
        { t: "Your name on your work", d: "Everything you make is credited to you, and it becomes proof for your portfolio." },
      ],
    },
    aim: {
      kicker: "OUR AIM",
      title: "What we aim for",
      text: "We build AI models and agents that solve real problems, and we use them to serve science. Our rule is simple: AI works beside people and never instead of them. We build in Arabic and English, and we are growing a team strong enough to carry Luminode from Jordan as far as it can go.",
      chips: ["AI beside people", "Build in two languages", "Grow a team that lasts"],
    },
    roles: {
      kicker: "THE TEAMS",
      title: "Pick your team",
      sub: "Choose the team that fits you. Each one shows what you will do and what we expect from you.",
      does: "What you will do",
      expect: "What we expect from you",
      join: "Join this team",
    },
    rules: {
      kicker: "STRICT RULES",
      title: "The rules. We mean them.",
      lead: "Luminode is a team, not a hobby corner. Joining means you agree to every rule below.",
      items: [
        { t: "Be active", d: "Check in with your team every week and answer messages within 48 hours." },
        { t: "Know your task", d: "Every member owns something with a deadline. If you don't know yours, ask on day one." },
        { t: "Deliver or tell us", d: "If you can't finish, say so before the deadline, never after it." },
        { t: "Help us grow", d: "Bring ideas, share Luminode with people you know and help your teammates." },
        { t: "Respect everyone", d: "Treat teammates, learners and the science with respect. Give credit where it is due." },
        { t: "Silence has a limit", d: "Three weeks without a word or notice means we assume you have left, and your task goes to someone else." },
      ],
    },
    steps: {
      kicker: "HOW IT WORKS",
      title: "How joining works",
      items: [
        { t: "Apply", d: "Fill in the form below. Be honest and specific." },
        { t: "We read", d: "We read every application and may write back with questions." },
        { t: "Short chat", d: "A friendly call or messages to see how you work and what you want to learn." },
        { t: "Welcome", d: "You get your task, your team and your first deadline." },
      ],
    },
    apply: {
      kicker: "YOUR TURN",
      title: "Apply to Luminode",
      sideTitle: "Ready? Tell us who you are.",
      tips: [
        "Say what you can do and what you have made",
        "Be honest about how much time you have",
        "One short paragraph is enough",
      ],
    },
    form: {
      team: "Which team?",
      choose: "Choose a team",
      name: "Full name",
      email: "Email",
      phone: "Phone",
      why: "Why do you think you can fit?",
      whyHint: "Tell us what you can do, what you have made and what you want to learn.",
      agree: "I have read the rules and I will follow them.",
      send: "Send my application",
      sending: "Sending...",
      burst: "SENT!",
      okTitle: "Application received",
      ok: "We will contact you by email. Keep an eye on your inbox, and your spam folder too.",
      errors: {
        invalid: "Please fill in every field. Your reason needs at least 20 characters.",
        email: "That email address doesn't look right.",
        phone: "Please enter a valid phone number.",
        role: "Please choose a team.",
        agree: "Please confirm that you have read the rules.",
        limit: "Too many applications from your connection. Please try again later.",
        failed: "We couldn't send your application. Please email us at",
      },
    },
  },
  ar: {
    back: "العودة إلى لومينود",
    hero: {
      kicker: "باب التسجيل مفتوح",
      title1: "انضم إلى",
      title2: "لومينود",
      sub: "نبني ذكاءً اصطناعياً بجانب الإنسان، لا مكانه. تعال وابنِه معنا.",
      teams: "اكتشف الفرق",
      apply: "قدّم الآن",
      burst: "انضم إلينا!",
    },
    why: {
      kicker: "لماذا نحن",
      title: "لماذا تنضم إلينا؟",
      items: [
        { t: "ابنِ ما يستخدمه الناس", d: "أدواتنا ووكلاؤنا تعمل فعلاً ويستخدمها أناس حقيقيون. عملك يصل إلى الناس ولا يبقى في مجلد." },
        { t: "تعلّم بالتجربة", d: "اعمل بجانب طلاب ومطوّرين في الذكاء الاصطناعي والبرمجة والتصميم والعلوم. اسأل، جرّب، أخطئ، ثم أصلح." },
        { t: "فريق يحضر دائماً", d: "لا بطل وحيداً هنا. نخطط معاً، ونساعد بعضنا، ونحتفل بالإنجازات." },
        { t: "اسمك على عملك", d: "كل ما تصنعه يُنسب إليك، ويصبح دليلاً في ملف أعمالك." },
      ],
    },
    aim: {
      kicker: "هدفنا",
      title: "ما نطمح إليه",
      text: "نبني نماذج ووكلاء ذكاء اصطناعي تحل مشاكل حقيقية، ونسخّرها لخدمة العلم. قاعدتنا بسيطة: الذكاء الاصطناعي يعمل بجانب الإنسان ولا يحلّ مكانه. نبني بالعربية والإنجليزية، وننمّي فريقاً قوياً يحمل لومينود من الأردن إلى أبعد ما يستطيع.",
      chips: ["ذكاء بجانب الإنسان", "ابنِ بلغتين", "كوّن فريقاً يدوم"],
    },
    roles: {
      kicker: "الفرق",
      title: "اختر فريقك",
      sub: "اختر الفريق الذي يناسبك. لكل فريق ما ستفعله وما نتوقعه منك.",
      does: "ماذا ستفعل",
      expect: "ماذا نتوقع منك",
      join: "انضم إلى هذا الفريق",
    },
    rules: {
      kicker: "قواعد صارمة",
      title: "القواعد. ونحن جادّون فيها.",
      lead: "لومينود فريق، وليست زاوية هواية. الانضمام يعني أنك توافق على كل قاعدة أدناه.",
      items: [
        { t: "كن نشيطاً", d: "تواصل مع فريقك كل أسبوع، وردّ على الرسائل خلال 48 ساعة." },
        { t: "اعرف مهمتك", d: "لكل عضو مهمة لها موعد. إن لم تعرف مهمتك فاسأل منذ اليوم الأول." },
        { t: "سلّم أو أخبرنا", d: "إن لم تستطع الإنجاز فقلها قبل الموعد، لا بعده." },
        { t: "ساعدنا لننمو", d: "قدّم أفكاراً، وعرّف الناس بلومينود، وساعد زملاءك." },
        { t: "احترم الجميع", d: "عامل الزملاء والمتعلمين والعلم باحترام، وانسب الفضل لأصحابه." },
        { t: "للصمت حدّ", d: "ثلاثة أسابيع بلا كلمة ولا إشعار تعني أننا نفترض أنك غادرت، وتنتقل مهمتك إلى غيرك." },
      ],
    },
    steps: {
      kicker: "كيف يعمل",
      title: "كيف يتم الانضمام",
      items: [
        { t: "قدّم", d: "املأ النموذج أدناه بصدق ووضوح." },
        { t: "نقرأ", d: "نقرأ كل طلب وقد نكتب إليك بأسئلة." },
        { t: "حديث قصير", d: "مكالمة أو رسائل ودية لنعرف كيف تعمل وماذا تريد أن تتعلم." },
        { t: "أهلاً بك", d: "تحصل على مهمتك وفريقك وأول موعد تسليم." },
      ],
    },
    apply: {
      kicker: "دورك الآن",
      title: "قدّم إلى لومينود",
      sideTitle: "جاهز؟ عرّفنا بنفسك.",
      tips: [
        "قل ما تستطيع فعله وما صنعته من قبل",
        "كن صادقاً بشأن وقتك",
        "فقرة قصيرة تكفي",
      ],
    },
    form: {
      team: "أي فريق؟",
      choose: "اختر فريقاً",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      why: "لماذا تظن أنك مناسب؟",
      whyHint: "أخبرنا ماذا تستطيع، وماذا صنعت، وماذا تريد أن تتعلم.",
      agree: "قرأت القواعد وسألتزم بها.",
      send: "أرسل طلبي",
      sending: "جارٍ الإرسال...",
      burst: "وصل!",
      okTitle: "وصل طلبك",
      ok: "سنتواصل معك عبر البريد الإلكتروني. تفقّد صندوق الوارد، ومجلد الرسائل غير المرغوبة أيضاً.",
      errors: {
        invalid: "يرجى تعبئة كل الحقول، وسبب انضمامك يحتاج 20 حرفاً على الأقل.",
        email: "عنوان البريد الإلكتروني غير صحيح.",
        phone: "يرجى إدخال رقم هاتف صحيح.",
        role: "يرجى اختيار فريق.",
        agree: "يرجى تأكيد أنك قرأت القواعد.",
        limit: "طلبات كثيرة من اتصالك. حاول لاحقاً.",
        failed: "تعذر إرسال طلبك. راسلنا على",
      },
    },
  },
} satisfies Record<Lang, unknown>;
