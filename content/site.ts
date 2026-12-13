/**
 * ============================================================================
 *  CONTENT / SITE DATA — single source of truth
 * ============================================================================
 *  Edit THIS ONE FILE to update the whole website (all languages, all pages).
 *  Every page and component reads from here. Nothing else holds copy.
 *
 *  Supported locales: en (English, LTR) · fa (فارسی, RTL) · zh (中文, LTR)
 *  Detection (locale routing) lives in src/middleware.ts:
 *    cookie → Vercel geo header (x-vercel-ip-country / x-vercel-ip-timezone)
 *    → Accept-Language → default (en).
 * ============================================================================
 */

export type Locale = "en" | "fa" | "zh";
export const locales: Locale[] = ["en", "fa", "zh"];
export const defaultLocale: Locale = "en";

/** A value translated into every locale. */
export type Localized<T = string> = Record<Locale, T>;

export const isLocale = (x: string): x is Locale =>
  x === "en" || x === "fa" || x === "zh";

/** Pick the localized value (with an en fallback). */
export function pick<T>(v: Localized<T>, locale: Locale): T {
  return v[locale] ?? v.en;
}

/* --------------------------------------------------------------------------
 *  SITE CONFIG
 *  - url: fallback only; production URL is taken from NEXT_PUBLIC_SITE_URL
 *         at build time (see src/lib/seo.ts) so sitemap/canonical are correct.
 *  - instagram.username: shown on the site AND used by the nightly Action
 *         (the Action reads INSTAGRAM_USERNAME from GitHub Variables, but it
 *          must match this value).
 * -------------------------------------------------------------------------- */
export const site = {
  name: { en: "Amir Fardi", fa: "امیر فردی", zh: "阿米尔·法尔迪" } as Localized,
  shortName: {
    en: "Amir Fardi",
    fa: "امیر فردی",
    zh: "阿米尔·法尔迪",
  } as Localized,
  role: {
    en: "Morshed of Zurkhaneh",
    fa: "مرشد زورخانه",
    zh: "祖尔汗内莫尔谢德",
  } as Localized,
  brandSub: {
    en: "Morshed · Zurkhaneh",
    fa: "مرشد · زورخانه",
    zh: "莫尔谢德 · 祖尔汗内",
  } as Localized,
  url: "https://amir-fardi.vercel.app",
  ogImage: "/assets/hero.jpg",
  instagram: {
    username: "morshed_amirfardi",
    label: { en: "Instagram", fa: "اینستاگرام", zh: "Instagram" } as Localized,
    handleLabel: {
      en: "@morshed.amirfardi",
      fa: "@morshed.amirfardi",
      zh: "@morshed.amirfardi",
    } as Localized,
    // how many posts to show on the homepage feed
    feedLimit: 6,
  },
};

/* --------------------------------------------------------------------------
 *  NAV + COMMON UI
 * -------------------------------------------------------------------------- */
export const nav = {
  about: { en: "About", fa: "درباره من", zh: "关于" } as Localized,
  education: { en: "Education", fa: "تحصیلات", zh: "学历" } as Localized,
  art: { en: "Art", fa: "هنر", zh: "艺术" } as Localized,
  sport: { en: "Sport", fa: "ورزش", zh: "运动" } as Localized,
  management: { en: "Leadership", fa: "مدیریت", zh: "领导力" } as Localized,
  skills: { en: "Skills", fa: "مهارت‌ها", zh: "技能" } as Localized,
  honors: { en: "Honors", fa: "افتخارات", zh: "荣誉" } as Localized,
  content: { en: "Stories", fa: "مطالب", zh: "文章" } as Localized,
  contact: { en: "Contact", fa: "تماس", zh: "联系" } as Localized,
};

export const ui = {
  viewProfile: {
    en: "View Profile",
    fa: "مشاهده رزومه",
    zh: "查看简历",
  } as Localized,
  getInTouch: {
    en: "Get in Touch",
    fa: "تماس با من",
    zh: "联系我",
  } as Localized,
  viewAll: { en: "View all", fa: "مشاهده همه", zh: "查看全部" } as Localized,
  readMore: { en: "Read more", fa: "ادامه مطلب", zh: "阅读全文" } as Localized,
  back: { en: "Back", fa: "بازگشت", zh: "返回" } as Localized,
  backHome: {
    en: "Back to home",
    fa: "بازگشت به خانه",
    zh: "返回首页",
  } as Localized,
  allStories: {
    en: "All stories",
    fa: "همه مطالب",
    zh: "全部文章",
  } as Localized,
  allHonors: {
    en: "All honors",
    fa: "همه افتخارات",
    zh: "全部荣誉",
  } as Localized,
  followInstagram: {
    en: "Follow on Instagram",
    fa: "دنبال‌کردن در اینستاگرام",
    zh: "在 Instagram 关注",
  } as Localized,
  latestPosts: {
    en: "Latest from Instagram",
    fa: "آخرین پست‌های اینستاگرام",
    zh: "Instagram 最新动态",
  } as Localized,
  feedEmpty: {
    en: "Instagram posts are refreshed nightly. Follow the account to see the latest.",
    fa: "پست‌های اینستاگرام هر شب به‌روز می‌شوند. برای مشاهده آخرین پست‌ها، اکانت را دنبال کنید.",
    zh: "Instagram 内容每晚自动刷新，关注账号即可查看最新动态。",
  } as Localized,
  tagged: { en: "Featured", fa: "منتخب", zh: "精选" } as Localized,
  pageNotFound: {
    en: "Page not found",
    fa: "صفحه یافت نشد",
    zh: "页面未找到",
  } as Localized,
  notFoundDesc: {
    en: "The page you are looking for does not exist or has moved.",
    fa: "صفحه‌ای که به دنبال آن هستید وجود ندارد یا جابه‌جا شده است.",
    zh: "您要查找的页面不存在或已被移动。",
  } as Localized,
};

/* --------------------------------------------------------------------------
 *  HERO
 * -------------------------------------------------------------------------- */
export const hero = {
  eyebrow: {
    en: "Ritual · Rhythm · Pahlavani",
    fa: "آیین · ریتم · پهلوانی",
    zh: "仪式 · 节奏 · 帕赫拉万精神",
  } as Localized,
  name: site.name,
  role: site.role,
  tagline: {
    en: "Where the beat of the morshed's drum meets the spirit of the pahlavan.",
    fa: "آنجا که ضربِ مرشد با روحِ پهلوان پیوند می‌خورد.",
    zh: "莫尔谢德的鼓声节拍，与帕赫拉万之魂在此交汇。",
  } as Localized,
  location: { en: "Qom, Iran", fa: "قم، ایران", zh: "伊朗，库姆" } as Localized,
  since: {
    en: "Active since 1397",
    fa: "فعال از ۱۳۹۷",
    zh: "自1397年起活跃",
  } as Localized,
  focus: {
    en: "Music · Sport · Leadership",
    fa: "موسیقی · ورزش · مدیریت",
    zh: "音乐 · 运动 · 管理",
  } as Localized,
  beat: { en: "Morshed Beat", fa: "ضرب مرشد", zh: "莫尔谢德鼓点" } as Localized,
  scroll: { en: "Scroll", fa: "پیمایش", zh: "向下" } as Localized,
};

/* --------------------------------------------------------------------------
 *  STATS  (num may be non-numeric like "5th" — counters handle that)
 * -------------------------------------------------------------------------- */
export const stats = [
  {
    num: { en: "5th", fa: "پنجم", zh: "第五" } as Localized,
    label: {
      en: "National Rank",
      fa: "رتبه کشوری",
      zh: "全国排名",
    } as Localized,
  },
  {
    num: { en: "2,700+", fa: "۲٬۷۰۰+", zh: "2,700+" } as Localized,
    label: {
      en: "Active Athletes",
      fa: "ورزشکار فعال",
      zh: "活跃运动员",
    } as Localized,
  },
  {
    num: { en: "10", fa: "۱۰", zh: "10" } as Localized,
    label: {
      en: "Active Zurkhanehs",
      fa: "زورخانه فعال",
      zh: "活跃祖尔汗内馆",
    } as Localized,
  },
  {
    num: { en: "10+", fa: "۱۰+", zh: "10+" } as Localized,
    label: {
      en: "World & Asian Medals",
      fa: "مدال جهانی و آسیایی",
      zh: "世界与亚洲奖牌",
    } as Localized,
  },
];

/* --------------------------------------------------------------------------
 *  ABOUT
 * -------------------------------------------------------------------------- */
export const about = {
  eyebrow: { en: "Profile", fa: "معرفی", zh: "简介" } as Localized,
  title: { en: "About Me", fa: "درباره من", zh: "关于我" } as Localized,
  lead: {
    en: "Amir Fardi is a ritual music artist, a prominent Morshed of Zurkhaneh, an accomplished tonbak and zurkhaneh-zarb player, and a senior sports manager. He uniquely blends academic training in music with graduate studies in management and hands-on leadership of Iran's national and ritual sports. Since 1397 he has headed the Zurkhaneh Sports & Pahlavani Wrestling Board of Qom Province, lifting the province from 17th to the national top five — holding fifth place for three consecutive years — while expanding its academies and infrastructure. His work is the creative union of authentic ritual music and vocal art, the etiquette of the morshed in the gud, and systematic, results-driven sports management at the provincial, national and international level.",
    fa: "امیر فردی، هنرمند موسیقی آیینی، مرشد برجسته زورخانه، نوازنده چیره‌دست تنبک و ضرب زورخانه‌ای و مدیر ارشد ورزشی است که ترکیب منحصربه‌فردی از دانش آکادمیک موسیقی، تحصیلات تکمیلی مدیریت و تجربه عملی در راهبری ورزش‌های ملی و آیینی را در کارنامه دارد. از سال ۱۳۹۷ تاکنون به‌عنوان رئیس هیئت ورزش‌های زورخانه‌ای و کشتی پهلوانی استان قم، موفق به ارتقای چشمگیر جایگاه ورزش پهلوانی این استان از رتبه هفدهم به جمع پنج استان برتر کشور (تثبیت رتبه پنجم کشوری طی سه سال متوالی) و گسترش زیرساخت‌ها و آکادمی‌های پایه شده است. پیوند خلاقانه میان اصالت موسیقی و آواز آیینی، آداب و مرام مرشدی در گود زورخانه و مدیریت نظام‌مند و نتیجه‌محور ورزشی، محور اصلی فعالیت‌های هنری، آموزشی و اجرایی ایشان در سطح استانی، ملی و بین‌المللی است.",
    zh: "阿米尔·法尔迪是仪式音乐艺术家、杰出的祖尔汗内莫尔谢德（Morshed）、精通通巴克鼓与祖尔汗内扎尔布鼓的演奏家，亦是资深体育管理者。他将音乐的学术训练、管理学的深造与伊朗民族及仪式体育的实务领导经验独特地融为一体。自1397年起，他担任库姆省祖尔汗内运动与帕赫拉万式摔跤委员会主席，将该省排名从全国第17位提升至前五，并连续三年稳居第五，同时扩展基层基础设施与学院。他的事业，是仪式音乐与声乐的纯正传承、莫尔谢德在古德（场地）中的礼范，以及系统化、结果导向的体育管理——在省级、国家级与国际层面的创造性结合。",
  } as Localized,
  portraitTag: {
    en: "Live performance · Zurkhaneh zarb",
    fa: "اجرای زنده · ضرب زورخانه‌ای",
    zh: "现场演出 · 祖尔汗内扎尔布鼓",
  } as Localized,
};

export const roleCards = [
  {
    icon: "note",
    title: {
      en: "Ritual Music Artist",
      fa: "هنرمند موسیقی آیینی",
      zh: "仪式音乐艺术家",
    } as Localized,
    text: {
      en: "Master of tonbak and zurkhaneh zarb, epic and mystical vocal art, and the rhythmic leadership of athletes in the sardam.",
      fa: "نوازنده حرفه‌ای تنبک و ضرب زورخانه‌ای، آواز حماسی و عرفانی، و رهبری ریتمیک ورزشکاران در سردم.",
      zh: "精通通巴克鼓与祖尔汗内扎尔布鼓、史诗与神秘主义声乐，以及在赛尔达姆中对运动员的节奏引领。",
    } as Localized,
  },
  {
    icon: "drum",
    title: {
      en: "Morshed of Zurkhaneh",
      fa: "مرشد زورخانه",
      zh: "祖尔汗内莫尔谢德",
    } as Localized,
    text: {
      en: "Performs the full rites of morshedi — zarb and zang, rhythmic command of ancient exercises, and recitation of Ferdowsi's Shahnameh and devotional verse.",
      fa: "اجرای آداب کامل مرشدی — نواختن ضرب و زنگ، فرماندهی ریتمیک حرکات باستانی، و قرائت شاهنامه فردوسی و اشعار عرفانی و مدح.",
      zh: "完整呈现莫尔谢德仪轨——演奏扎尔布与赞格鼓、对古老动作的节奏指挥，以及诵读菲尔多西《列王纪》与虔诚诗篇。",
    } as Localized,
  },
  {
    icon: "star",
    title: {
      en: "Sports Leader",
      fa: "مدیر ورزشی",
      zh: "体育管理者",
    } as Localized,
    text: {
      en: "Strategic head of a provincial board with 2,700 athletes, 10 active zurkhanehs, 5 academies and 10+ world & Asian medals.",
      fa: "رئیس راهبردی یک هیئت استانی با ۲۷۰۰ ورزشکار، ۱۰ زورخانه فعال، ۵ آکادمی و بیش از ۱۰ مدال جهانی و آسیایی.",
      zh: "省级体育委员会的战略领导者——辖有2700名运动员、10座活跃祖尔汗内馆、5所学院及10余枚世界与亚洲奖牌。",
    } as Localized,
  },
];

/* --------------------------------------------------------------------------
 *  EDUCATION
 * -------------------------------------------------------------------------- */
export const education = {
  eyebrow: {
    en: "Academic Foundation",
    fa: "پایه آکادمیک",
    zh: "学术基础",
  } as Localized,
  title: { en: "Education", fa: "تحصیلات", zh: "学历" } as Localized,
};

export const educationCards = [
  {
    icon: "book",
    title: {
      en: "Master's in Management",
      fa: "کارشناسی ارشد مدیریت",
      zh: "管理学硕士",
    } as Localized,
    place: {
      en: "[University — to be provided]",
      fa: "[نام دانشگاه — در حال تکمیل]",
      zh: "[院校——待补充]",
    } as Localized,
    year: { en: "[Year]", fa: "[سال]", zh: "[年份]" } as Localized,
    desc: {
      en: "Graduate studies in management, complementing his artistic and sports leadership work.",
      fa: "تحصیلات تکمیلی در مدیریت، مکمل فعالیت‌های هنری و رهبری ورزشی ایشان.",
      zh: "管理学深造，与他的艺术及体育领导工作相辅相成。",
    } as Localized,
  },
  {
    icon: "note",
    title: {
      en: "Bachelor's in Music",
      fa: "کارشناسی موسیقی",
      zh: "音乐学士",
    } as Localized,
    place: {
      en: "[University — to be provided]",
      fa: "[نام دانشگاه — در حال تکمیل]",
      zh: "[院校——待补充]",
    } as Localized,
    year: { en: "[Year]", fa: "[سال]", zh: "[年份]" } as Localized,
    desc: {
      en: "Academic training in music science, ritual rhythmology and the dastgah system of Iranian vocal art.",
      fa: "آموزش آکادمیک علم موسیقی، ریتم‌شناسی آیینی و دستگاه‌های آواز ایرانی.",
      zh: "系统学习音乐学、仪式节奏学及伊朗声乐的达斯特加体系。",
    } as Localized,
  },
  {
    icon: "cert",
    title: {
      en: "Specialized Certifications",
      fa: "دوره‌ها و گواهی‌های تخصصی",
      zh: "专业资质证书",
    } as Localized,
    place: {
      en: "Federation & Music Institutions",
      fa: "فدراسیون و نهادهای موسیقی",
      zh: "联合会与音乐机构",
    } as Localized,
    year: { en: "Ongoing", fa: "مستمر", zh: "持续进修" } as Localized,
    desc: {
      en: "Ritual music science and Iranian vocal dastgahs; sports management, coaching and the art of morshedi under the Zurkhaneh Sports & Pahlavani Wrestling Federation.",
      fa: "علم موسیقی آیینی و دستگاه‌های آواز ایرانی؛ مدیریت ورزشی، مربیگری و هنر مرشدی زیر نظر فدراسیون ورزش‌های زورخانه‌ای و کشتی پهلوانی.",
      zh: "仪式音乐学与伊朗声乐达斯特加体系；祖尔汗内运动与帕赫拉万式摔跤联合会下的体育管理、教练与莫尔谢德艺术。",
    } as Localized,
  },
];

/* --------------------------------------------------------------------------
 *  ARTISTIC & MUSICAL CAREER (timeline)
 * -------------------------------------------------------------------------- */
export const art = {
  eyebrow: {
    en: "Music & Ritual",
    fa: "موسیقی و آیین",
    zh: "音乐与仪式",
  } as Localized,
  title: {
    en: "Artistic & Musical Career",
    fa: "سوابق هنری و موسیقایی",
    zh: "艺术与音乐履历",
  } as Localized,
};

export const artTimeline = [
  {
    year: {
      en: "Sep 2026 · 1405",
      fa: "شهریور ۱۴۰۵",
      zh: "2026年9月 · 1405",
    } as Localized,
    title: {
      en: "19th 'Haft-e Bahr-e Honar' Ceremony",
      fa: "نوزدهمین آیین «هفت بحر هنر»",
      zh: "第19届“七海之艺”典礼",
    } as Localized,
    place: {
      en: "Qom Culture & Art Hall",
      fa: "تالار فرهنگ و هنر قم",
      zh: "库姆文化与艺术大厅",
    } as Localized,
    desc: {
      en: "Ritual performance and zurkhaneh-zarb playing at the tribute to Qom province's culture and art figures, with the managing director of Iran's Music House and prominent masters present.",
      fa: "اجرای آیینی و نوازندگی ضرب زورخانه در نکوداشت نامداران فرهنگ و هنر استان قم، با حضور مدیرعامل خانه موسیقی ایران و اساتید برجسته.",
      zh: "在库姆省文化与艺术名士致敬典礼上的仪式演出与祖尔汗内扎尔布鼓演奏，伊朗音乐之家总经理及多位名家出席。",
    } as Localized,
  },
  {
    year: {
      en: "Jun 2025 · 1404",
      fa: "خرداد ۱۴۰۴",
      zh: "2025年6月 · 1404",
    } as Localized,
    title: {
      en: "17th National 'Haleleh-e Fereshteha' Festival",
      fa: "هفدهمین جشنواره ملی «هلهله فرشته‌ها»",
      zh: "第17届“天使欢呼”国家艺术节",
    } as Localized,
    place: {
      en: "Imam Khomeini (RA) Cultural Complex, Qom",
      fa: "مجتمع فرهنگی امام خمینی (ره) قم",
      zh: "库姆伊玛目霍梅尼文化综合体",
    } as Localized,
    desc: {
      en: "Special guest and ritual artist, performing alongside leading figures of culture, art and media.",
      fa: "میهمان ویژه و هنرمند آیینی، اجرا در کنار چهره‌های مطرح فرهنگی، هنری و رسانه‌ای کشور.",
      zh: "作为特邀嘉宾与仪式艺术家，与国内文化、艺术与媒体知名人士同台演出。",
    } as Localized,
  },
  {
    year: {
      en: "Jul 2023 · 1402",
      fa: "تیر ۱۴۰۲",
      zh: "2023年7月 · 1402",
    } as Localized,
    title: {
      en: "16th Iran Regional Music Festival (Region 1)",
      fa: "شانزدهمین جشنواره موسیقی نواحی ایران (منطقه یک)",
      zh: "第16届伊朗地方音乐节（第一区）",
    } as Localized,
    place: {
      en: "'Varna' Complex, Gonbad-e Kavus, Golestan",
      fa: "مجموعه «وارنا»، گنبد کاووس، گلستان",
      zh: "“瓦尔纳”综合体，戈勒斯坦省贡巴德卡武斯",
    } as Localized,
    desc: {
      en: "Representing Qom's zurkhaneh music with an official stage performance, organized by the Music Office of the Ministry of Culture and the Iranian Music Association.",
      fa: "نمایندگی موسیقی زورخانه‌ای استان قم و اجرای رسمی صحنه‌ای، به همت دفتر موسیقی وزارت فرهنگ و ارشاد اسلامی و انجمن موسیقی ایران.",
      zh: "代表库姆省祖尔汗内音乐进行正式舞台演出，由文化部音乐办公室与伊朗音乐协会主办。",
    } as Localized,
  },
  {
    year: {
      en: "2018–present · 1397–",
      fa: "۱۳۹۷ تاکنون",
      zh: "2018年至今 · 1397—",
    } as Localized,
    title: {
      en: "Live Morshedi & Ritual Music",
      fa: "اجرای زنده مرشدی و موسیقی آیینی",
      zh: "现场莫尔谢德仪式与仪式音乐",
    } as Localized,
    place: {
      en: "Major sports & cultural ceremonies",
      fa: "آیین‌های بزرگ ورزشی و فرهنگی",
      zh: "重大体育与文化典礼",
    } as Localized,
    desc: {
      en: "Zarb and epic vocal at the tribute to Qom's world and Asian wrestling medalists (Fajr Wrestling House, Azar 1397) and at national and religious occasions.",
      fa: "ضرب و آواز حماسی در آیین تجلیل از مدال‌آوران جهانی و آسیایی کشتی استان قم (خانه کشتی فجر، آذر ۱۳۹۷) و مناسبت‌های ملی و مذهبی.",
      zh: "在库姆摔跤世界及亚洲奖牌得主致敬典礼（费泽尔摔跤馆，1397年阿扎尔月）及国家与宗教场合演奏扎尔布鼓并吟唱史诗。",
    } as Localized,
  },
  {
    year: { en: "Continuous", fa: "مستمر", zh: "持续进行" } as Localized,
    title: {
      en: "Tonbak & Zarb Performance and Teaching",
      fa: "نوازندگی تنبک و ضرب و تدریس موسیقی آیینی",
      zh: "通巴克鼓与扎尔布演奏及教学",
    } as Localized,
    place: { en: "Qom", fa: "قم", zh: "库姆" } as Localized,
    desc: {
      en: "Specialized tonbak and zurkhaneh-zarb playing grounded in music science, blending epic and mystical verse with traditional meters; teaching and mentoring young students — including national award winners.",
      fa: "نوازندگی تخصصی تنبک و ضرب زورخانه با تکیه بر دانش موسیقی و تلفیق شعر حماسی و عرفانی با اوزان سنتی؛ آموزش و هدایت هنرجویان جوان، از جمله برگزیدگان کشوری.",
      zh: "以音乐学为根基的通巴克鼓与祖尔汗内扎尔布专业演奏，将史诗与神秘主义诗篇与传统格律相融合；教授并指导青年学子——其中不乏全国获奖者。",
    } as Localized,
  },
];

/* --------------------------------------------------------------------------
 *  ZURKHANEH SPORT CAREER (timeline)
 * -------------------------------------------------------------------------- */
export const sport = {
  eyebrow: { en: "In the Gud", fa: "در گود", zh: "古德之中" } as Localized,
  title: {
    en: "Zurkhaneh Sports Career",
    fa: "سوابق ورزش زورخانه‌ای",
    zh: "祖尔汗内运动履历",
  } as Localized,
};

export const sportTimeline = [
  {
    year: {
      en: "Oct–Nov 2026 · 1405",
      fa: "آبان ۱۴۰۵",
      zh: "2026年10–11月 · 1405",
    } as Localized,
    title: {
      en: "National Miyandari & Morshedi Art Championships",
      fa: "رقابت‌های کشوری میانداری انفرادی و هنر مرشدی",
      zh: "全国米扬达里个人赛与莫尔谢德艺术锦标赛",
    } as Localized,
    place: {
      en: "Birjand (16th anniversary of UNESCO registration)",
      fa: "بیرجند (شانزدهمین سالگرد ثبت جهانی یونسکو)",
      zh: "比尔詹德（联合国教科文组织登录16周年）",
    } as Localized,
    desc: {
      en: "Coach and head of the Qom delegation; Qom won gold in youth morshedi art and silver in youth individual miyandari.",
      fa: "مربی و سرپرست تیم اعزامی استان قم؛ کسب مدال طلای هنر مرشدی جوانان و نقره میانداری انفرادی جوانان توسط نمایندگان قم.",
      zh: "任库姆省代表队教练与领队；库姆队获青年莫尔谢德艺术金牌及青年米扬达里个人赛银牌。",
    } as Localized,
  },
  {
    year: {
      en: "Sep–Oct 2025 · 1404",
      fa: "مهر ۱۴۰۴",
      zh: "2025年9–10月 · 1404",
    } as Localized,
    title: {
      en: "National Cadet Premier League Champions",
      fa: "قهرمان لیگ برتر زورخانه‌ای نوجوانان کشور",
      zh: "全国青少年祖尔汗内超级联赛冠军",
    } as Localized,
    place: {
      en: "Team Entekhab Capital Development Group – Qom · Urmia",
      fa: "تیم گروه توسعه سرمایه‌گذاری انتخاب – قم · ارومیه",
      zh: "选择资本开发集团队—库姆 · 乌尔米耶",
    } as Localized,
    desc: {
      en: "Team manager of the champions; won the final 289–285 over Foolad Mobarakeh Sepahan at the 6,000-seat Ghadir Hall, alongside the Asian competitions and with the Minister of Sport present.",
      fa: "سرپرست تیم قهرمان؛ پیروزی ۲۸۹ بر ۲۸۵ برابر فولاد مبارکه سپاهان در فینال سالن ۶۰۰۰ نفری غدیر، هم‌زمان با مسابقات آسیایی و با حضور وزیر ورزش و جوانان.",
      zh: "任冠军队领队；在6000人加迪尔体育馆决赛中以289比285击败莫巴雷克钢铁塞帕汉队，赛事与亚洲锦标赛同期举行，体育与青年部长出席。",
    } as Localized,
  },
  {
    year: { en: "Continuous", fa: "مستمر", zh: "持续进行" } as Localized,
    title: {
      en: "Morshedi in the Zurkhaneh & Sardam",
      fa: "مرشدی زورخانه و فعالیت در سردم",
      zh: "祖尔汗内与赛尔达姆中的莫尔谢德",
    } as Localized,
    place: {
      en: "Qom & national arenas",
      fa: "زورخانه‌های قم و میادین ملی",
      zh: "库姆及全国场馆",
    } as Localized,
    desc: {
      en: "Full morshedi rites — zarb and zang, rhythmic command of ancient exercises, recitation of Ferdowsi's Shahnameh and devotional verse; morshedi talent-scouting alongside master Seyed Mohammad-Ali Eshaghi, training morsheds of all ages.",
      fa: "آداب کامل مرشدی — ضرب و زنگ، رهبری ریتمیک حرکات باستانی، قرائت شاهنامه فردوسی و اشعار عرفانی و مدح؛ همکاری در استعدادیابی مرشدی (همگام با استاد سید محمدعلی اسحاقی) و تربیت مرشد در تمامی رده‌های سنی.",
      zh: "完整的莫尔谢德仪轨——扎尔布与赞格鼓、对古老动作的节奏指挥、诵读菲尔多西《列王纪》与虔诚诗篇；与赛义德·穆罕默德阿里·伊斯哈吉大师合作进行莫尔谢德人才选拔，培养各年龄段莫尔谢德。",
    } as Localized,
  },
];

/* --------------------------------------------------------------------------
 *  MANAGEMENT & EXECUTIVE
 * -------------------------------------------------------------------------- */
export const management = {
  eyebrow: {
    en: "Leadership & Impact",
    fa: "رهبری و تأثیر",
    zh: "领导力与影响",
  } as Localized,
  title: {
    en: "Management & Executive",
    fa: "سوابق مدیریتی و اجرایی",
    zh: "管理与行政履历",
  } as Localized,
  intro: {
    en: "Heading the Qom Province board since 1397, reelected with 8 of 9 votes in Shahrivar 1405, with the province rising from 17th to a three-year hold on 5th place nationally.",
    fa: "ریاست هیئت استان قم از ۱۳۹۷، انتخاب مجدد با ۸ رأی از ۹ در شهریور ۱۴۰۵، و ارتقای استان از رتبه هفدهم به تثبیت رتبه پنجم کشوری طی سه سال متوالی.",
    zh: "自1397年起担任库姆省委员会主席，于1405年沙赫里瓦尔月以9票中8票连任，并使该省从第17位跃升至连续三年稳居全国第五。",
  } as Localized,
  roleTitle: {
    en: "Head of the Zurkhaneh Sports & Pahlavani Wrestling Board of Qom Province",
    fa: "رئیس هیئت ورزش‌های زورخانه‌ای و کشتی پهلوانی استان قم",
    zh: "库姆省祖尔汗内运动与帕赫拉万式摔跤委员会主席",
  } as Localized,
  roleLine: {
    en: "1397–1409 (several consecutive terms) · Reelected 22 Shahrivar 1405 with 8 of 9 votes; received the official decree from the president of the national federation.",
    fa: "۱۳۹۷ تا ۱۴۰۹ (چند دوره پیاپی) · انتخاب مجدد در ۲۲ شهریور ۱۴۰۵ با کسب ۸ رأی از ۹؛ دریافت حکم رسمی از رئیس فدراسیون ورزش‌های زورخانه‌ای و کشتی پهلوانی.",
    zh: "1397–1409（连续多届）· 1405年沙赫里瓦尔月22日以9票中8票连任，获国家联合会主席正式任命书。",
  } as Localized,
  achHead: {
    en: "Key Achievements",
    fa: "دستاوردهای شاخص",
    zh: "主要成就",
  } as Localized,
  achSub: {
    en: "A selection of outcomes under his leadership of the Qom board.",
    fa: "گزیده‌ای از دستاوردها تحت رهبری ایشان در هیئت استان قم.",
    zh: "其领导库姆省委员会期间的部分成果。",
  } as Localized,
};

export const managementAchievements = [
  {
    title: {
      en: "National Rank Leap",
      fa: "جهش رتبه کشوری",
      zh: "全国排名跃升",
    } as Localized,
    desc: {
      en: "From 17th (1397) into the top 10 (1398), then 5th nationally held for three consecutive years (1402–1405).",
      fa: "از جایگاه هفدهم (۱۳۹۷) به جمع ۱۰ هیئت برتر (۱۳۹۸) و تثبیت رتبه پنجم کشوری طی سه سال متوالی (۱۴۰۲ تا ۱۴۰۵).",
      zh: "从第17位（1397）跻身全国前十（1398），并连续三年（1402–1405）稳居全国第五。",
    } as Localized,
  },
  {
    title: {
      en: "Infrastructure Growth",
      fa: "توسعه زیرساخت‌ها",
      zh: "基础设施扩展",
    } as Localized,
    desc: {
      en: "10 active zurkhanehs plus 1 under construction, standardized gud and sardam, with 3 new zurkhanehs pursued in the county towns.",
      fa: "۱۰ زورخانه فعال و ۱ زورخانه در حال احداث، استانداردسازی گودها و سردم‌ها و پیگیری ساخت و تجهیز ۳ زورخانه جدید در شهرستان‌های استان.",
      zh: "10座活跃祖尔汗内馆及1座在建，标准化古德与赛尔达姆，并在各县镇推进3座新馆的建设与装备。",
    } as Localized,
  },
  {
    title: {
      en: "Base & Academies",
      fa: "گسترش ورزش پایه و آکادمی‌ها",
      zh: "基层与学院发展",
    } as Localized,
    desc: {
      en: "Around 2,700 active athletes across 5 specialized academies and school bases; successful 'Pahlavan Saeed' school zurkhaneh program.",
      fa: "حدود ۲۷۰۰ ورزشکار فعال در ۵ آکادمی تخصصی و پایگاه‌های مدارس؛ اجرای موفق طرح ورزش زورخانه‌ای دانش‌آموزی (طرح پهلوان سعید).",
      zh: "约2700名活跃运动员分布于5所专业学院及学校基地；成功推行“帕赫拉万赛义德”校园祖尔汗内体育计划。",
    } as Localized,
  },
  {
    title: {
      en: "Championship & International",
      fa: "درخشش قهرمانی و بین‌المللی",
      zh: "冠军与国际佳绩",
    } as Localized,
    desc: {
      en: "10+ world & Asian medals (1401–1405); national-team athletes in mil-e sangin, charkh-e tiz, mil-bazi and miyandari; national runner-up in miyandari & morshedi art for cadets and youth (1404); gold in mil-bazi and team bronze at the first national youth festival (1404).",
      fa: "بیش از ۱۰ مدال جهانی و آسیایی (۱۴۰۱ تا ۱۴۰۵)؛ ملی‌پوشان برجسته در میل سنگین، چرخ تیز، میل‌بازی و میانداری؛ نایب‌قهرمانی کشور در میانداری و هنر مرشدی نونهالان و نوجوانان (۱۴۰۴) و کسب مدال طلای میل‌بازی و برنز تیمی در نخستین جشنواره ملی خردسالان (۱۴۰۴).",
      zh: "10余枚世界与亚洲奖牌（1401–1405）；在米勒桑金、查尔赫提兹、米勒巴兹与米扬达里项目涌现国手；1404年获全国米扬达里及莫尔谢德艺术少儿与青少年组亚军，并在首届全国少儿节获米勒巴兹金牌及团体铜牌。",
    } as Localized,
  },
  {
    title: {
      en: "Hosting & Cadre-Building",
      fa: "میزبانی و کادرسازی",
      zh: "办赛与人才建设",
    } as Localized,
    desc: {
      en: "Hosted national cadet & youth championships (20+ provinces); trained 20 new coaches and hosted the federation's refereeing courses.",
      fa: "میزبانی مسابقات کشوری نونهالان و نوجوانان (بیش از ۲۰ استان)؛ تربیت ۲۰ مربی جدید و میزبانی دوره‌های داوری فدراسیون.",
      zh: "主办全国少儿与青少年锦标赛（逾20省参加）；培养20名新教练并承办联合会裁判课程。",
    } as Localized,
  },
  {
    title: {
      en: "Cultural & Sport Diplomacy",
      fa: "دیپلماسی فرهنگی و ورزشی",
      zh: "文化与体育外交",
    } as Localized,
    desc: {
      en: "Sent a 6-person ancient-sports team to the Qom Cultural Week in Nabatieh, Lebanon (1397), with a cooperation agreement to build a zurkhaneh and dispatch a coach and morshed; programs with the seminary and Al-Mustafa International University to introduce zurkhaneh to international students.",
      fa: "اعزام تیم ۶ نفره باستانی‌کار استان به هفته فرهنگی قم در نبطیه لبنان (۱۳۹۷) و انعقاد تفاهم‌نامه برای احداث زورخانه و اعزام مربی و مرشد؛ برنامه‌های همکاری با حوزه علمیه و جامعةالمصطفی العالمیه برای معرفی ورزش زورخانه‌ای به طلاب بین‌المللی.",
      zh: "1397年派遣6人传统运动队赴黎巴嫩奈拜提耶参加“库姆文化周”，并签署建设祖尔汗内馆及派遣教练与莫尔谢德的合作协议；与宗教学院及穆斯塔法国际大学合作，向国际学生介绍祖尔汗内运动。",
    } as Localized,
  },
  {
    title: {
      en: "Sponsorship & Social Responsibility",
      fa: "جذب حامی و مسئولیت اجتماعی",
      zh: "赞助与社会责任",
    } as Localized,
    desc: {
      en: "Synergy with the private sector (e.g., Entekhab Capital Development Group) to support base teams and revive the culture of pahlavani.",
      fa: "هم‌افزایی با بخش خصوصی (نظیر گروه توسعه سرمایه‌گذاری انتخاب) برای پشتیبانی از تیم‌های پایه و احیای فرهنگ پهلوانی.",
      zh: "与私营部门（如选择资本开发集团）协同，支持基层队伍并复兴帕赫拉万文化。",
    } as Localized,
  },
  {
    title: {
      en: "Crisis Management",
      fa: "مدیریت بحران",
      zh: "危机管理",
    } as Localized,
    desc: {
      en: "Launched the 'Sport at Home' campaign during the COVID pandemic (1399); continued sports and correctional activities in education and the Langrud prison zurkhaneh.",
      fa: "راه‌اندازی پویش «ورزش در خانه» در دوران همه‌گیری کرونا (۱۳۹۹) و استمرار فعالیت‌های ورزشی و اصلاحی در زورخانه‌های آموزش و پرورش و ندامتگاه لنگرود.",
      zh: "在新冠疫情期间（1399）发起“居家运动”行动，并在教育与兰格鲁德监狱祖尔汗内馆持续开展体育与矫正活动。",
    } as Localized,
  },
];

/* --------------------------------------------------------------------------
 *  SKILLS
 * -------------------------------------------------------------------------- */
export const skills = {
  eyebrow: {
    en: "Craft & Capability",
    fa: "مهارت و توانمندی",
    zh: "技艺与能力",
  } as Localized,
  title: { en: "Skills", fa: "مهارت‌ها", zh: "技能" } as Localized,
};

export const skillGroups = [
  {
    title: {
      en: "Artistic & Ritual",
      fa: "هنری و آیینی",
      zh: "艺术与仪式",
    } as Localized,
    items: [
      {
        name: {
          en: "Tonbak & Zurkhaneh Zarb",
          fa: "تنبک و ضرب زورخانه‌ای",
          zh: "通巴克鼓与祖尔汗内扎尔布",
        } as Localized,
        level: 95,
      },
      {
        name: {
          en: "Ritual & Epic Vocal",
          fa: "آواز آیینی و حماسی",
          zh: "仪式与史诗声乐",
        } as Localized,
        level: 88,
      },
      {
        name: {
          en: "Shahnameh Recitation",
          fa: "شاهنامه‌خوانی",
          zh: "《列王纪》诵读",
        } as Localized,
        level: 90,
      },
      {
        name: {
          en: "Rhythmic Leadership of Athletes",
          fa: "رهبری ریتمیک ورزشکاران",
          zh: "运动员节奏引领",
        } as Localized,
        level: 92,
      },
    ],
  },
  {
    title: {
      en: "Management & Strategic",
      fa: "مدیریتی و راهبردی",
      zh: "管理与战略",
    } as Localized,
    items: [
      {
        name: {
          en: "Strategic Sports Management",
          fa: "مدیریت راهبردی هیئت‌های ورزشی",
          zh: "体育委员会战略管理",
        } as Localized,
        level: 93,
      },
      {
        name: {
          en: "Event Organization & Hosting",
          fa: "سازماندهی و میزبانی رویدادها",
          zh: "赛事组织与承办",
        } as Localized,
        level: 90,
      },
      {
        name: {
          en: "Talent-Scouting & Cadre-Building",
          fa: "استعدادیابی و کادرسازی",
          zh: "人才选拔与梯队建设",
        } as Localized,
        level: 89,
      },
      {
        name: {
          en: "Sponsorship & Inter-Agency Relations",
          fa: "جذب حامی و تعامل بین‌نهادی",
          zh: "招商与跨部门协作",
        } as Localized,
        level: 85,
      },
    ],
  },
  {
    title: {
      en: "Educational & Communication",
      fa: "آموزشی و ارتباطی",
      zh: "教育与沟通",
    } as Localized,
    items: [
      {
        name: {
          en: "Teaching Rhythm & Morshedi Etiquette",
          fa: "تدریس ریتم و آداب مرشدی",
          zh: "节奏与莫尔谢德礼范教学",
        } as Localized,
        level: 91,
      },
      {
        name: {
          en: "Public Speaking & Media",
          fa: "سخنرانی و بیان رسانه‌ای",
          zh: "公开演讲与媒体表达",
        } as Localized,
        level: 84,
      },
      {
        name: {
          en: "Promoting Pahlavani Culture",
          fa: "ترویج فرهنگ پهلوانی",
          zh: "弘扬帕赫拉万文化",
        } as Localized,
        level: 90,
      },
    ],
  },
];

/* --------------------------------------------------------------------------
 *  HONORS  — full list lives at /[locale]/honors ; only `featured` show on home
 * -------------------------------------------------------------------------- */
export const honorsSection = {
  eyebrow: { en: "Recognition", fa: "افتخارات", zh: "荣誉" } as Localized,
  title: {
    en: "Honors & Certificates",
    fa: "مدارک، گواهی‌ها و افتخارات",
    zh: "荣誉与证书",
  } as Localized,
  intro: {
    en: "A consolidated record of decrees, commendations and medals across his artistic, sporting and executive work.",
    fa: "گردآوری مدارک، تقدیرها و مدال‌ها در حوزه‌های هنری، ورزشی و اجرایی ایشان.",
    zh: "其在艺术、体育与行政领域所获任命、表彰与奖牌的综合记录。",
  } as Localized,
};

export const honors = [
  {
    featured: true,
    year: { en: "1405", fa: "۱۴۰۵", zh: "1405" } as Localized,
    text: {
      en: "Reelected and received the decree as head of the Qom Province board from the president of the national federation.",
      fa: "انتخاب مجدد و دریافت حکم ریاست هیئت ورزش‌های زورخانه‌ای و کشتی پهلوانی استان قم از رئیس فدراسیون ملی.",
      zh: "连任并获国家联合会主席颁发的库姆省委员会主席任命书。",
    } as Localized,
  },
  {
    featured: true,
    year: { en: "1405", fa: "۱۴۰۵", zh: "1405" } as Localized,
    text: {
      en: "Commendation from the national federation president for successful management and maintaining 5th place nationally for three consecutive years.",
      fa: "تقدیر رئیس فدراسیون ورزش‌های زورخانه‌ای کشور به پاس مدیریت موفق و حفظ رتبه پنجم کشوری طی سه سال متوالی.",
      zh: "获国家祖尔汗内运动联合会主席表彰，以嘉奖其成功管理及连续三年保持全国第五。",
    } as Localized,
  },
  {
    featured: false,
    year: { en: "1405", fa: "۱۴۰۵", zh: "1405" } as Localized,
    text: {
      en: "National gold and silver medals won by the Qom team under his coaching and management (Birjand).",
      fa: "کسب مدال طلا و نقره کشوری توسط تیم استان قم تحت مربیگری و سرپرستی ایشان (مسابقات بیرجند).",
      zh: "其执教与管理下的库姆队（比尔詹德赛）获全国金牌与银牌。",
    } as Localized,
  },
  {
    featured: true,
    year: { en: "1404", fa: "۱۴۰۴", zh: "1404" } as Localized,
    text: {
      en: "National cadet Premier League championship trophy as team manager (Urmia).",
      fa: "کسب جام قهرمانی لیگ برتر زورخانه‌ای نوجوانان کشور به‌عنوان سرپرست تیم (ارومیه).",
      zh: "任领队率队获全国青少年祖尔汗内超级联赛冠军奖杯（乌尔米耶）。",
    } as Localized,
  },
  {
    featured: false,
    year: { en: "1404", fa: "۱۴۰۴", zh: "1404" } as Localized,
    text: {
      en: "Qom national runner-up in individual miyandari and morshedi art for cadets and youth (hosted in Qom).",
      fa: "نایب‌قهرمانی استان قم در رقابت‌های کشوری میانداری انفرادی و هنر مرشدی نونهالان و نوجوانان (به میزبانی قم).",
      zh: "库姆省获全国少儿与青少年米扬达里个人赛及莫尔谢德艺术亚军（库姆承办）。",
    } as Localized,
  },
  {
    featured: false,
    year: { en: "1402", fa: "۱۴۰۲", zh: "1402" } as Localized,
    text: {
      en: "Selected performance at the 16th Iran Regional Music Festival (Iran Music Association & Ministry of Culture).",
      fa: "حضور و اجرای برگزیده در شانزدهمین جشنواره موسیقی نواحی ایران (انجمن موسیقی ایران و وزارت فرهنگ و ارشاد اسلامی).",
      zh: "在第16届伊朗地方音乐节获选演出（伊朗音乐协会与文化部）。",
    } as Localized,
  },
  {
    featured: false,
    year: { en: "1398", fa: "۱۳۹۸", zh: "1398" } as Localized,
    text: {
      en: "Qom board listed among the top 10 national boards by cultural, championship and mass-sport indicators.",
      fa: "قرار گرفتن هیئت ورزش‌های زورخانه‌ای استان قم در فهرست ۱۰ هیئت برتر کشور از نظر شاخص‌های فرهنگی، قهرمانی و همگانی.",
      zh: "库姆省委员会因文化、竞技与全民体育指标跻身全国前十委员会之列。",
    } as Localized,
  },
];

/* --------------------------------------------------------------------------
 *  NOTABLE WORKS (homepage cards)
 * -------------------------------------------------------------------------- */
export const worksSection = {
  eyebrow: {
    en: "Signature Moments",
    fa: "لحظات شاخص",
    zh: "标志性时刻",
  } as Localized,
  title: {
    en: "Notable Works",
    fa: "نمونه آثار و دستاوردهای شاخص",
    zh: "代表作品与成就",
  } as Localized,
};

export const works = [
  {
    icon: "mic",
    title: {
      en: "16th Iran Regional Music Festival",
      fa: "شانزدهمین جشنواره موسیقی نواحی ایران",
      zh: "第16届伊朗地方音乐节",
    } as Localized,
    desc: {
      en: "Official zurkhaneh music performance in Gonbad-e Kavus (1402).",
      fa: "اجرای رسمی موسیقی زورخانه‌ای در گنبد کاووس (۱۴۰۲).",
      zh: "在贡巴德卡武斯的祖尔汗内音乐正式演出（1402）。",
    } as Localized,
    tag: { en: "Music", fa: "موسیقی", zh: "音乐" } as Localized,
  },
  {
    icon: "drum",
    title: {
      en: "19th 'Haft-e Bahr-e Honar'",
      fa: "نوزدهمین «هفت بحر هنر»",
      zh: "第19届“七海之艺”",
    } as Localized,
    desc: {
      en: "Live zarb and morshedi vocal at the national ceremony in Qom (1405).",
      fa: "اجرای زنده ضرب و آواز مرشدی در آیین ملی قم (۱۴۰۵).",
      zh: "在库姆全国典礼上的现场扎尔布鼓与莫尔谢德声乐（1405）。",
    } as Localized,
    tag: { en: "Ritual", fa: "آیینی", zh: "仪式" } as Localized,
  },
  {
    icon: "star",
    title: {
      en: "1405 General Assembly Report",
      fa: "گزارش مجمع عمومی ۱۴۰۵",
      zh: "1405年大会报告",
    } as Localized,
    desc: {
      en: "10 zurkhanehs, 2,700 athletes, 5 academies and 10+ Asian & world medals.",
      fa: "۱۰ زورخانه فعال، ۲۷۰۰ ورزشکار، ۵ آکادمی تخصصی و بیش از ۱۰ مدال آسیایی و جهانی.",
      zh: "10座祖尔汗内馆、2700名运动员、5所专业学院及10余枚亚洲与世界奖牌。",
    } as Localized,
    tag: { en: "Leadership", fa: "مدیریت", zh: "管理" } as Localized,
  },
  {
    icon: "trophy",
    title: {
      en: "National Cadet Premier League Title",
      fa: "قهرمانی لیگ برتر نوجوانان",
      zh: "全国青少年超级联赛夺冠",
    } as Localized,
    desc: {
      en: "Managed the champion team of the Shohada-yeghtedar Cup (1404).",
      fa: "سرپرستی تیم قهرمان جام شهدای اقتدار (۱۴۰۴).",
      zh: "执掌“烈士威权杯”冠军队（1404）。",
    } as Localized,
    tag: { en: "Sport", fa: "ورزش", zh: "运动" } as Localized,
  },
];

/* --------------------------------------------------------------------------
 *  MEMBERSHIPS · LANGUAGES & INTERESTS · REFERENCES
 * -------------------------------------------------------------------------- */
export const membershipsSection = {
  eyebrow: { en: "Affiliations", fa: "عضویت‌ها", zh: "所属机构" } as Localized,
  title: { en: "Memberships", fa: "عضویت‌ها", zh: "会员身份" } as Localized,
};

export const memberships = [
  {
    title: {
      en: "Head, Qom Zurkhaneh Sports & Pahlavani Wrestling Board",
      fa: "رئیس هیئت ورزش‌های زورخانه‌ای و کشتی پهلوانی استان قم",
      zh: "库姆省祖尔汗内运动与帕赫拉万式摔跤委员会主席",
    } as Localized,
    desc: {
      en: "Under the national Zurkhaneh Sports & Pahlavani Wrestling Federation of IR Iran.",
      fa: "وابسته به فدراسیون ورزش‌های زورخانه‌ای و کشتی پهلوانی ج.ا.ا.",
      zh: "隶属伊朗伊斯兰共和国祖尔汗内运动与帕赫拉万式摔跤联合会。",
    } as Localized,
  },
  {
    title: {
      en: "Member, Qom Music Artists Community",
      fa: "عضو جامعه هنرمندان موسیقی استان قم",
      zh: "库姆省音乐艺术家协会会员",
    } as Localized,
    desc: {
      en: "Collaborating with the Qom Music Association and the Art Credit Fund programs.",
      fa: "همکاری با انجمن موسیقی استان قم و برنامه‌های صندوق اعتباری هنر.",
      zh: "与库姆省音乐协会及艺术信贷基金项目合作。",
    } as Localized,
  },
];

export const personalSection = {
  eyebrow: { en: "Personal", fa: "اطلاعات شخصی", zh: "个人" } as Localized,
  title: {
    en: "Languages & Interests",
    fa: "زبان‌ها و علایق",
    zh: "语言与兴趣",
  } as Localized,
  langsHead: { en: "Languages", fa: "زبان‌ها", zh: "语言" } as Localized,
  interestsHead: { en: "Interests", fa: "علایق", zh: "兴趣" } as Localized,
};

export const languages = [
  {
    name: { en: "Persian", fa: "فارسی", zh: "波斯语" } as Localized,
    level: { en: "Native", fa: "زبان مادری", zh: "母语" } as Localized,
  },
  {
    name: {
      en: "Foreign languages",
      fa: "زبان‌های خارجی",
      zh: "外语",
    } as Localized,
    level: {
      en: "[To be provided]",
      fa: "[در حال تکمیل]",
      zh: "[待补充]",
    } as Localized,
  },
];

export const interests = [
  {
    en: "Research & preservation of Iranian ritual and regional music.",
    fa: "پژوهش و پاسداشت موسیقی آیینی و نواحی ایران.",
    zh: "研究并保护伊朗仪式与地方音乐。",
  } as Localized,
  {
    en: "Promoting the culture of pahlavani and javanmardi among youth.",
    fa: "ترویج فرهنگ پهلوانی و جوانمردی در میان نوجوانان و جوانان.",
    zh: "在青少年中弘扬帕赫拉万与青年美德（javanmardi）文化。",
  } as Localized,
  {
    en: "Oral history of zurkhaneh and Persian epic literature.",
    fa: "تاریخ شفاهی زورخانه و ادبیات حماسی فارسی.",
    zh: "祖尔汗内口述史与波斯史诗文学。",
  } as Localized,
];

export const referencesSection = {
  eyebrow: {
    en: "On Request",
    fa: "در صورت نیاز",
    zh: "应要求提供",
  } as Localized,
  title: { en: "References", fa: "معرف‌ها", zh: "推荐人" } as Localized,
  text: {
    en: "Available on request from officials of the Zurkhaneh Sports & Pahlavani Wrestling Federation, the Qom Sport & Youth Department, and prominent masters of music and morshedi in Iran.",
    fa: "در صورت نیاز، اسامی و اطلاعات تماس افراد مرجع از میان مسئولان فدراسیون ورزش‌های زورخانه‌ای و کشتی پهلوانی، اداره‌کل ورزش و جوانان استان قم و اساتید برجسته موسیقی و مرشدی کشور قابل ارائه است.",
    zh: "如有需要，可提供来自祖尔汗内运动与帕赫拉万式摔跤联合会官员、库姆省体育与青年厅以及伊朗著名音乐与莫尔谢德大师的推荐人联系方式。",
  } as Localized,
};

/* --------------------------------------------------------------------------
 *  CONTACT  (form posts to /api/contact → Web3Forms)
 * -------------------------------------------------------------------------- */
export const contactSection = {
  eyebrow: {
    en: "Reach Out",
    fa: "با من در تماس باشید",
    zh: "与我联系",
  } as Localized,
  title: { en: "Contact", fa: "تماس", zh: "联系方式" } as Localized,
  intro: {
    en: "For invitations, performances, collaborations or press enquiries — use the form or the channels below.",
    fa: "برای دعوت به اجرا، همکاری یا پرسش‌های رسانه‌ای — از فرم یا راه‌های ارتباطی زیر استفاده کنید.",
    zh: "邀约演出、合作或媒体咨询，请使用下方表单或联系方式。",
  } as Localized,
  formName: { en: "Your name", fa: "نام شما", zh: "您的姓名" } as Localized,
  formEmail: {
    en: "Your email",
    fa: "پست الکترونیک شما",
    zh: "您的邮箱",
  } as Localized,
  formMsg: { en: "Your message", fa: "پیام شما", zh: "您的留言" } as Localized,
  send: { en: "Send Message", fa: "ارسال پیام", zh: "发送留言" } as Localized,
  sending: { en: "Sending…", fa: "در حال ارسال…", zh: "发送中…" } as Localized,
  formOk: {
    en: "Thank you — your message has been sent. We'll be in touch soon.",
    fa: "سپاسگارم — پیام شما ارسال شد. به‌زودی پاسخ خواهیم داد.",
    zh: "谢谢——您的留言已发送，我们会尽快与您联系。",
  } as Localized,
  formErr: {
    en: "Something went wrong. Please try again or email directly.",
    fa: "خطایی رخ داد. لطفاً دوباره تلاش کنید یا مستقیم ایمیل بزنید.",
    zh: "出错了，请重试或直接发送邮件。",
  } as Localized,
  formInvalid: {
    en: "Please complete all fields.",
    fa: "لطفاً همه فیلدها را کامل کنید.",
    zh: "请填写所有字段。",
  } as Localized,
};

export const contactFields = [
  {
    icon: "pin",
    k: { en: "Location", fa: "محل سکونت", zh: "所在地" } as Localized,
    v: { en: "Qom, Iran", fa: "قم، ایران", zh: "伊朗，库姆" } as Localized,
  },
  {
    icon: "phone",
    k: { en: "Phone", fa: "تلفن", zh: "电话" } as Localized,
    v: {
      en: "[To be provided]",
      fa: "[در حال تکمیل]",
      zh: "[待补充]",
    } as Localized,
  },
  {
    icon: "mail",
    k: { en: "Email", fa: "پست الکترونیک", zh: "电子邮箱" } as Localized,
    v: {
      en: "[To be provided]",
      fa: "[در حال تکمیل]",
      zh: "[待补充]",
    } as Localized,
  },
  {
    icon: "globe",
    k: {
      en: "Social / Website",
      fa: "شبکه‌های اجتماعی / وب‌سایت",
      zh: "社交/网站",
    } as Localized,
    v: {
      en: "[To be provided]",
      fa: "[در حال تکمیل]",
      zh: "[待补充]",
    } as Localized,
  },
];

/* --------------------------------------------------------------------------
 *  FOOTER
 * -------------------------------------------------------------------------- */
export const footer = {
  meta: {
    en: "Morshed of Zurkhaneh, ritual music artist and sports leader from Qom, Iran — uniting the rhythm of the drum, the etiquette of the morshed, and systematic sports management.",
    fa: "مرشد زورخانه، هنرمند موسیقی آیینی و مدیر ورزشی از قم، ایران — پیوندِ ضربِ مرشد، آدابِ مرشدی و مدیریت نظام‌مند ورزشی.",
    zh: "来自伊朗库姆的祖尔汗内莫尔谢德、仪式音乐艺术家与体育管理者——将鼓声节拍、莫尔谢德礼范与系统化体育管理融为一体。",
  } as Localized,
  linksTitle: { en: "Explore", fa: "بخش‌ها", zh: "浏览" } as Localized,
  rights: {
    en: "© 1405 Amir Fardi. All rights reserved.",
    fa: "© ۱۴۰۵ امیر فردی. تمامی حقوق محفوظ است.",
    zh: "© 1405 阿米尔·法尔迪。保留所有权利。",
  } as Localized,
  craft: {
    en: "Crafted with rhythm · Zurkhaneh heritage",
    fa: "با ریتمِ ضرب · میراث زورخانه",
    zh: "以鼓点节奏铸就 · 祖尔汗内传承",
  } as Localized,
};

/* --------------------------------------------------------------------------
 *  STORIES / ARTICLES  — full listing at /[locale]/content, detail at
 *  /[locale]/content/[slug]. Only `featured` appear on the homepage.
 *  Edit body paragraphs in place; adding a new object adds a new page + sitemap entry.
 * -------------------------------------------------------------------------- */
export type ArticleTag =
  | "music"
  | "ritual"
  | "sport"
  | "leadership"
  | "diplomacy"
  | "culture";

export const articleTags: Record<ArticleTag, Localized> = {
  music: { en: "Music", fa: "موسیقی", zh: "音乐" },
  ritual: { en: "Ritual", fa: "آیینی", zh: "仪式" },
  sport: { en: "Sport", fa: "ورزش", zh: "运动" },
  leadership: { en: "Leadership", fa: "مدیریت", zh: "管理" },
  diplomacy: { en: "Diplomacy", fa: "دیپلماسی", zh: "外交" },
  culture: { en: "Culture", fa: "فرهنگ", zh: "文化" },
};

export type ArticleBody = {
  title: Localized;
  excerpt: Localized;
  body: Localized<string[]>;
};

export type Article = {
  slug: string;
  /** ISO-ish date string used for ordering & display (localized at render). */
  date: Localized;
  tags: ArticleTag[];
  featured: boolean;
  cover?: string;
} & ArticleBody;

export const articles: Article[] = [
  {
    slug: "haft-bahr-honar-1405",
    featured: true,
    date: {
      en: "September 2026",
      fa: "شهریور ۱۴۰۵",
      zh: "2026年9月",
    } as Localized,
    tags: ["ritual", "music"],
    title: {
      en: "Ritual Zarb at the 19th 'Haft-e Bahr-e Honar'",
      fa: "ضرب آیینی در نوزدهمین «هفت بحر هنر»",
      zh: "第19届“七海之艺”上的仪式扎尔布鼓",
    } as Localized,
    excerpt: {
      en: "Morshed Amir Fardi opened Qom's tribute to its culture and art figures with zurkhaneh zarb and morshedi rites.",
      fa: "مرشد امیر فردی آیین نکوداشت نامداران فرهنگ و هنر استان قم را با ضرب زورخانه و آداب مرشدی گشود.",
      zh: "莫尔谢德·阿米尔·法尔迪以祖尔汗内扎尔布鼓与莫尔谢德仪轨，为库姆省文化与艺术名士致敬典礼拉开序幕。",
    } as Localized,
    body: {
      en: [
        "In Shahrivar 1405, the 19th 'Haft-e Bahr-e Honar' ceremony gathered Qom's culture and art figures at the province's Culture & Art Hall, organized by the Art Credit Fund and the General Directorate of Culture and Islamic Guidance of Qom, with the managing director of Iran's Music House and a number of the country's prominent masters of literature and music in attendance.",
        "Amir Fardi delivered the opening segment — morshedi and the ancient zarb — setting the spiritual tone of the evening. The performance wove the rhythmic architecture of the zurkhaneh with devotional and epic verse, presenting the morshed not only as a musician but as the custodian of a living ritual tradition that anchors the ceremony's homage to Qom's artists.",
      ],
      fa: [
        "در شهریور ۱۴۰۵، نوزدهمین آیین «هفت بحر هنر» با گردهمایی نامداران فرهنگ و هنر استان قم در تالار فرهنگ و هنر برگزار شد؛ این مراسم به همت صندوق اعتباری هنر و اداره‌کل فرهنگ و ارشاد اسلامی استان قم و با حضور مدیرعامل خانه موسیقی ایران و جمعی از اساتید برجسته ادبیات و موسیقی کشور برگزار گردید.",
        "امیر فردی بخش افتتاحیه — مرشدی و ضرب باستانی — را بر عهده داشت و لحن معنوی آیین را رقم زد. این اجرا، ساختار ریتمیک زورخانه را با اشعار عرفانی و حماسی در هم تنید و مرشد را نه تنها نوازنده، که نگهبان سنت زنده‌ای معرفی کرد که پایه‌ی تجلیل از هنرمندان قم است.",
      ],
      zh: [
        "1405年沙赫里瓦尔月，第19届“七海之艺”典礼在库姆省文化与艺术大厅举行，汇聚该省文化与艺术名士。活动由艺术信贷基金与库姆省文化及伊斯兰指导厅主办，伊朗音乐之家总经理及多位国内文学与音乐名家出席。",
        "阿米尔·法尔迪担纲开篇环节——莫尔谢德仪轨与古老的扎尔布鼓，奠定了整晚的精神基调。演出将祖尔汗内的节奏架构与虔诚、史诗诗篇交织，呈现莫尔谢德不仅是乐手，更是一脉活态仪式传统的守护者，正是这一传统支撑着典礼对库姆艺术家的致敬。",
      ],
    } as Localized<string[]>,
  },
  {
    slug: "haleleh-fereshteha-1404",
    featured: false,
    date: { en: "June 2025", fa: "خرداد ۱۴۰۴", zh: "2025年6月" } as Localized,
    tags: ["ritual", "culture"],
    title: {
      en: "Guest Artist at the 17th 'Haleleh-e Fereshteha' Festival",
      fa: "هنرمند میهمان در هفدهمین جشنواره «هلهله فرشته‌ها»",
      zh: "第17届“天使欢呼”艺术节特邀艺术家",
    } as Localized,
    excerpt: {
      en: "A special guest appearance blending morshedi ritual music with the festival's celebration of culture, art and media.",
      fa: "حضور ویژه و تلفیق موسیقی آیینی مرشدی با جشن فرهنگ، هنر و رسانه.",
      zh: "作为特邀嘉宾，将莫尔谢德仪式音乐与艺术节对文化、艺术与媒体的礼赞相融合。",
    } as Localized,
    body: {
      en: [
        "The 17th national 'Haleleh-e Fereshteha' festival, held at the Imam Khomeini (RA) Cultural Complex in Qom, brings together leading figures from culture, art and media. Amir Fardi appeared as a special guest and ritual artist, bringing the sound of the zurkhaneh into a festival setting.",
        "His segment paired zurkhaneh zarb with morshedi vocal recitation, demonstrating how the rhythms of the gud translate beyond the sports arena into broader cultural stages — a recurring theme in his work of carrying ritual music to new audiences.",
      ],
      fa: [
        "هفدهمین جشنواره ملی «هلهله فرشته‌ها» در مجتمع فرهنگی امام خمینی (ره) قم و با حضور چهره‌های برجسته فرهنگی، هنری و رسانه‌ای برگزار می‌شود. امیر فردی به‌عنوان میهمان ویژه و هنرمند آیینی، صدای زورخانه را به فضای جشنواره آورد.",
        "بخش ایشان، ضرب زورخانه را با آواز و قرائت مرشدی همراه کرد و نشان داد که ریتم‌های گود چگونه از میادین ورزشی فراتر رفته و بر صحنه‌های فرهنگی گسترده‌تر می‌نشینند — محوری که در کارنامه ایشان برای آشنایی مخاطبان تازه با موسیقی آیینی تکرار می‌شود.",
      ],
      zh: [
        "第17届“天使欢呼”国家艺术节在库姆伊玛目霍梅尼文化综合体举行，汇聚文化、艺术与媒体界的知名人士。阿米尔·法尔迪作为特邀嘉宾与仪式艺术家，将祖尔汗内的声音带入艺术节现场。",
        "其演出将祖尔汗内扎尔布鼓与莫尔谢德声乐诵读相结合，展现古德的节奏如何超越体育场馆、走向更广阔的文化舞台——这是他致力于让仪式音乐触达新受众的又一实践。",
      ],
    } as Localized<string[]>,
  },
  {
    slug: "regional-music-festival-1402",
    featured: false,
    date: { en: "July 2023", fa: "تیر ۱۴۰۲", zh: "2023年7月" } as Localized,
    tags: ["music"],
    title: {
      en: "Qom's Zurkhaneh Music on a National Stage",
      fa: "موسیقی زورخانه‌ای قم بر صحنه‌ای ملی",
      zh: "库姆祖尔汗内音乐登上国家舞台",
    } as Localized,
    excerpt: {
      en: "An official zurkhaneh-music performance representing Qom at the 16th Iran Regional Music Festival.",
      fa: "اجرای رسمی موسیقی زورخانه‌ای به نمایندگی از استان قم در شانزدهمین جشنواره موسیقی نواحی ایران.",
      zh: "在第16届伊朗地方音乐节上代表库姆省的祖尔汗内音乐正式演出。",
    } as Localized,
    body: {
      en: [
        "In Tir 1402, the 16th Iran Regional Music Festival (Region 1) was held at the 'Varna' complex in Gonbad-e Kavus, Golestan, organized by the Music Office of the Ministry of Culture and the Iranian Music Association. Amir Fardi represented Qom's zurkhaneh music with an official stage performance.",
        "The appearance placed the ritual music of the zurkhaneh alongside Iran's rich regional traditions, underscoring its status as a living strand of the country's musical heritage and giving Qom's morshedi art national visibility.",
      ],
      fa: [
        "در تیر ۱۴۰۲، شانزدهمین جشنواره موسیقی نواحی ایران (منطقه یک) در مجموعه «وارنا» گنبد کاووس، گلستان برگزار شد؛ این رویداد به همت دفتر موسیقی وزارت فرهنگ و ارشاد اسلامی و انجمن موسیقی ایران تدارک دیده شد. امیر فردی با اجرای رسمی صحنه‌ای، موسیقی زورخانه‌ای استان قم را نمایندگی کرد.",
        "این حضور، موسیقی آیینی زورخانه را در کنار سنت‌های پربار نواحی ایران قرار داد و جایگاه آن را به‌عنوان حلقه‌ای زنده از میراث موسیقی کشور برجسته ساخت و به هنر مرشدی قم دیده‌شدی ملی بخشید.",
      ],
      zh: [
        "1402年提尔月（7月），第16届伊朗地方音乐节（第一区）在戈勒斯坦省贡巴德卡武斯的“瓦尔纳”综合体举行，由文化部音乐办公室与伊朗音乐协会主办。阿米尔·法尔迪以一场正式舞台演出代表库姆省的祖尔汗内音乐。",
        "此次亮相将祖尔汗内仪式音乐置于伊朗丰富的地方传统之列，彰显其作为国家音乐遗产中活态一脉的地位，也让库姆的莫尔谢德艺术获得了全国性的能见度。",
      ],
    } as Localized<string[]>,
  },
  {
    slug: "cadet-premier-league-1404",
    featured: true,
    date: { en: "October 2025", fa: "مهر ۱۴۰۴", zh: "2025年10月" } as Localized,
    tags: ["sport", "leadership"],
    title: {
      en: "National Cadet Premier League Champions",
      fa: "قهرمانان لیگ برتر زورخانه‌ای نوجوانان کشور",
      zh: "全国青少年祖尔汗内超级联赛夺冠",
    } as Localized,
    excerpt: {
      en: "As team manager, Amir Fardi led Qom's cadets to the national title, edging Foolad Mobarakeh Sepahan 289–285 in the final.",
      fa: "در جایگاه سرپرست تیم، امیر فردی نوجوانان قم را به قهرمانی کشوری رساند و در فینال ۲۸۹ بر ۲۸۵ برابر فولاد مبارکه سپاهان پیروز شد.",
      zh: "作为领队，阿米尔·法尔迪率库姆青少年队夺得全国冠军，决赛以289比285险胜莫巴雷克钢铁塞帕汉队。",
    } as Localized,
    body: {
      en: [
        "In Mehr 1404, the final of the national Zurkhaneh Premier League for cadets — the Shohada-yeghtedar Cup — was held in the 6,000-seat Ghadir Hall of Urmia, alongside the Asian competitions and with the Minister of Sport and Youth present. The Qom team, sponsored by the Entekhab Capital Development Group and managed by Amir Fardi, met Foolad Mobarakeh Sepahan in the final.",
        "Qom won the final 289–285 to claim the national championship, a result that reflected the depth of the province's cadet base and the systematic planning of its board — from academy pipelines to coaching and competition readiness.",
      ],
      fa: [
        "در مهر ۱۴۰۴، فینال لیگ برتر زورخانه‌ای نوجوانان کشور (جام شهدای اقتدار) در سالن ۶۰۰۰ نفری غدیر ارومیه و هم‌زمان با مسابقات آسیایی و با حضور وزیر ورزش و جوانان برگزار شد. تیم قم، با حمایت گروه توسعه سرمایه‌گذاری انتخاب و سرپرستی امیر فردی، در فینال برابر فولاد مبارکه سپاهان قرار گرفت.",
        "تیم قم با پیروزی ۲۸۹ بر ۲۸۵ به قهرمانی کشوری دست یافت؛ نتیجه‌ای که عمق پایه نوجوانان استان و برنامه‌ریزی نظام‌مند هیئت — از خطوط آکادمی تا مربیگری و آمادگی رقابتی — را نمایان ساخت.",
      ],
      zh: [
        "1405年梅赫尔月（10月），全国青少年祖尔汗内超级联赛决赛——“烈士威权杯”——在乌尔米耶6000人加迪尔体育馆举行，赛事与亚洲锦标赛同期，体育与青年部长出席。由选择资本开发集团赞助、阿米尔·法尔迪执掌的库姆队在决赛中对阵莫巴雷克钢铁塞帕汉队。",
        "库姆队以289比285获胜，夺得全国冠军。这一结果体现了该省青少年基础的厚度与委员会的系统规划——从学院梯队到教练培养与竞赛备战。",
      ],
    } as Localized<string[]>,
  },
  {
    slug: "birjand-miyandari-1405",
    featured: false,
    date: {
      en: "November 2026",
      fa: "آبان ۱۴۰۵",
      zh: "2026年11月",
    } as Localized,
    tags: ["sport"],
    title: {
      en: "Gold in Morshedi Art, Silver in Miyandari at Birjand",
      fa: "طلای هنر مرشدی و نقره میانداری در بیرجند",
      zh: "比尔詹德赛：莫尔谢德艺术夺金、米扬达里摘银",
    } as Localized,
    excerpt: {
      en: "Coaching and heading the Qom delegation at the national individual miyandari & morshedi-art championships.",
      fa: "مربی‌گری و سرپرستی تیم اعزامی قم در رقابت‌های کشوری میانداری انفرادی و هنر مرشدی.",
      zh: "在全国米扬达里个人赛与莫尔谢德艺术锦标赛中任库姆代表队教练与领队。",
    } as Localized,
    body: {
      en: [
        "In Aban 1405, the national individual miyandari and morshedi-art championships for youth and adults were held in Birjand, coinciding with the 16th anniversary of the UNESCO inscription of zurkhaneh rituals. Amir Fardi served as coach and head of the Qom delegation.",
        "Qom's representatives won gold in youth morshedi art and silver in youth individual miyandari — a result that pairs his two fields, the artistic and the athletic, and shows the province producing strong performers in both the rhythm and the sport of the zurkhaneh.",
      ],
      fa: [
        "در آبان ۱۴۰۵، رقابت‌های کشوری میانداری انفرادی و هنر مرشدی برای جوانان و بزرگسالان در بیرجند برگزار شد؛ برگزاری هم‌زمان با شانزدهمین سالگرد ثبت جهانی آیین‌های زورخانه‌ای در فهرست یونسکو. امیر فردی مربی و سرپرست تیم اعزامی قم بود.",
        "نمایندگان قم مدال طلای هنر مرشدی جوانان و نقره میانداری انفرادی جوانان را کسب کردند؛ نتیجه‌ای که دو حوزه هنری و ورزشی ایشان را در کنار هم قرار داد و نشان داد استان قم در ریتم و ورزش زورخانه، اجراکننده‌هایی برجسته تربیت می‌کند.",
      ],
      zh: [
        "1405年阿班月（11月），全国青年与成人米扬达里个人赛及莫尔谢德艺术锦标赛在比尔詹德举行，恰逢祖尔汗内仪式列入联合国教科文组织名录16周年。阿米尔·法尔迪任库姆代表队教练与领队。",
        "库姆选手获青年莫尔谢德艺术金牌与青年米扬达里个人赛银牌——这一成绩将其艺术与体育两大领域并置，也显示该省在祖尔汗内的节奏与竞技两端均培养出优秀人才。",
      ],
    } as Localized<string[]>,
  },
  {
    slug: "qom-board-rise",
    featured: true,
    date: {
      en: "1397 – present",
      fa: "۱۳۹۷ تاکنون",
      zh: "1397年至今",
    } as Localized,
    tags: ["leadership"],
    title: {
      en: "From 17th to 5th: Rebuilding Qom's Pahlavani Board",
      fa: "از رتبه ۱۷ تا ۵: بازسازی هیئت پهلوانی قم",
      zh: "从第17到第5：重建库姆帕赫拉万委员会",
    } as Localized,
    excerpt: {
      en: "How a decade of strategic leadership lifted Qom's zurkhaneh sport from 17th to a three-year hold on 5th place nationally.",
      fa: "چگونه یک دهه رهبری راهبردی، ورزش زورخانه‌ای قم را از رتبه ۱۷ به تثبیت سه‌ساله در رتبه پنجم کشوری رساند.",
      zh: "十年的战略领导如何将库姆祖尔汗内运动从第17位提升至连续三年稳居全国第五。",
    } as Localized,
    body: {
      en: [
        "When Amir Fardi took over the Zurkhaneh Sports & Pahlavani Wrestling Board of Qom Province in 1397, the province sat at 17th in the national rankings. His first term pushed it into the top 10 by 1398, and from 1402 the board held 5th place nationally for three consecutive years — a position reaffirmed by a commendation from the federation president.",
        "The rise was built on several pillars: standardized infrastructure (10 active zurkhanehs and 1 under construction, with 3 more pursued in the county towns), a base of roughly 2,700 athletes across 5 specialized academies and school programs, a championship pipeline that delivered 10+ world and Asian medals between 1401 and 1405, and a cadre-building effort that trained 20 new coaches and hosted the federation's refereeing courses. He was reelected on 22 Shahrivar 1405 with 8 of 9 votes and received the official decree from the national federation president.",
      ],
      fa: [
        "هنگامی که امیر فردی در سال ۱۳۹۷ ریاست هیئت ورزش‌های زورخانه‌ای و کشتی پهلوانی استان قم را بر عهده گرفت، استان در رتبه هفدهم کشوری قرار داشت. در دوره نخست، هیئت در سال ۱۳۹۸ به جمع ده هیئت برتر راه یافت و از ۱۴۰۲ به مدت سه سال متوالی رتبه پنجم کشوری را تثبیت کرد — جایگاهی که با تقدیر رئیس فدراسیون نیز تأیید شد.",
        "این ارتقا بر چند پایه استوار بود: زیرساخت استاندارد (۱۰ زورخانه فعال و ۱ در حال احداث، با پیگیری ساخت ۳ زورخانه جدید در شهرستان‌ها)، پایه‌ای حدود ۲۷۰۰ ورزشکار در ۵ آکادمی تخصصی و برنامه‌های مدارس، خط لوله قهرمانی که میان ۱۴۰۱ تا ۱۴۰۵ بیش از ۱۰ مدال جهانی و آسیایی آورد، و تلاش کادرسازی که ۲۰ مربی جدید تربیت کرد و میزبان دوره‌های داوری فدراسیون بود. ایشان در ۲۲ شهریور ۱۴۰۵ با ۸ رأی از ۹ مجدداً انتخاب و حکم رسمی را از رئیس فدراسیون دریافت کرد.",
      ],
      zh: [
        "1397年，当阿米尔·法尔迪接掌库姆省祖尔汗内运动与帕赫拉万式摔跤委员会时，该省位列全国第17。在其首个任期内，委员会于1398年跻身全国前十，并自1402年起连续三年稳居全国第五——这一位次亦获联合会主席表彰确认。",
        "此次跃升建立在若干支柱之上：标准化的基础设施（10座活跃祖尔汗内馆、1座在建，并在各县镇推进3座新馆）；约2700名运动员的基层规模，分布于5所专业学院及校园项目；1401至1405年间产出10余枚世界与亚洲奖牌的冠军梯队；以及培养20名新教练、承办联合会裁判课程的人才建设。他于1405年沙赫里瓦尔月22日以9票中8票连任，并获国家联合会主席正式任命书。",
      ],
    } as Localized<string[]>,
  },
  {
    slug: "lebanon-cultural-week-1397",
    featured: false,
    date: { en: "2018", fa: "۱۳۹۷", zh: "2018年" } as Localized,
    tags: ["diplomacy", "culture"],
    title: {
      en: "Ancient Sports on the Road: Qom Cultural Week in Lebanon",
      fa: "باستانی‌کاران در راه: هفته فرهنگی قم در لبنان",
      zh: "传统运动走向远方：黎巴嫩库姆文化周",
    } as Localized,
    excerpt: {
      en: "A six-person ancient-sports team sent to Nabatieh, with an agreement to build a zurkhaneh and dispatch a coach and morshed.",
      fa: "اعزام تیم ۶ نفره باستانی‌کار به نبطیه و تفاهم‌نامه برای احداث زورخانه و اعزام مربی و مرشد.",
      zh: "派遣6人传统运动队赴奈拜提耶，并签署建设祖尔汗内馆及派遣教练与莫尔谢德的协议。",
    } as Localized,
    body: {
      en: [
        "In 1397, Qom's Cultural Week in Nabatieh, Lebanon, featured a six-person ancient-sports team sent from Qom province — an early example of the board's cultural diplomacy under Amir Fardi's leadership.",
        "Alongside the performances, a cooperation agreement was reached to build a zurkhaneh in the host city and to dispatch a coach and morshed, extending the practice of pahlavani beyond Iran's borders and tying the ritual to a long-term institutional presence abroad.",
      ],
      fa: [
        "در سال ۱۳۹۷، هفته فرهنگی قم در نبطیه لبنان با حضور تیم ۶ نفره باستانی‌کار اعزامی از استان قم برگزار شد — نمونه‌ای نخستین از دیپلماسی فرهنگی هیئت در دوران رهبری امیر فردی.",
        "در کنار اجراها، تفاهم‌نامه‌ای برای احداث زورخانه در شهر میزبان و اعزام مربی و مرشد منعقد شد؛ گامی که ورزش پهلوانی را از مرزهای ایران فراتر برد و این آیین را به حضور نهادمند و بلندمدت در خارج از کشور پیوند زد.",
      ],
      zh: [
        "1397年（2018年），在黎巴嫩奈拜提耶举办的“库姆文化周”上，一支来自库姆省的6人传统运动队登台亮相——这是阿米尔·法尔迪领导下委员会开展文化外交的早期范例。",
        "除演出外，双方还达成合作协议，将在主办城市建设一座祖尔汗内馆，并派遣教练与莫尔谢德，将帕赫拉万运动的实践推向伊朗境外，并把这一仪式与海外的长期机构化存在联系起来。",
      ],
    } as Localized<string[]>,
  },
  {
    slug: "sport-at-home-1399",
    featured: false,
    date: { en: "2020", fa: "۱۳۹۹", zh: "2020年" } as Localized,
    tags: ["leadership", "culture"],
    title: {
      en: "'Sport at Home': Keeping the Rhythm Through the Pandemic",
      fa: "«ورزش در خانه»: نگه‌داشتن ریتم در دوران همه‌گیری",
      zh: "“居家运动”：疫情期间不让节奏中断",
    } as Localized,
    excerpt: {
      en: "A campaign that kept zurkhaneh practice alive during COVID-19, alongside correctional programs in education and the Langrud prison zurkhaneh.",
      fa: "پویشی برای زنده نگه‌داشتن ورزش زورخانه در دوران کرونا، در کنار برنامه‌های اصلاحی در آموزش و پرورش و زورخانه ندامتگاه لنگرود.",
      zh: "一项在新冠疫情期间维系祖尔汗内锻炼的行动，并辅以教育与兰格鲁德监狱祖尔汗内馆的矫正项目。",
    } as Localized,
    body: {
      en: [
        "During the COVID-19 pandemic of 1399, Amir Fardi launched the 'Sport at Home' campaign so that zurkhaneh athletes could keep training within the constraints of lockdown — adapting the rhythm and discipline of the gud to the home.",
        "The same period saw the continuation of sports and correctional activities in the education system's zurkhanehs and in the Langrud prison zurkhaneh, reflecting a view of pahlavani as both physical culture and a vehicle for personal reform — the ethical core of the morshed's tradition.",
      ],
      fa: [
        "در دوران همه‌گیری کرونا در سال ۱۳۹۹، امیر فردی پویش «ورزش در خانه» را راه‌اندازی کرد تا ورزشکاران زورخانه‌ای در شرایط محدودیت، تمرین را ادامه دهند — ریتم و انضباط گود را با فضای خانه سازگار ساخت.",
        "در همان دوره، فعالیت‌های ورزشی و اصلاحی در زورخانه‌های آموزش و پرورش و زورخانه ندامتگاه لنگرود استمرار یافت؛ رویکردی که پهلوانی را همزمان فرهنگ جسمانی و ابزاری برای اصلاح فردی می‌داند — هسته اخلاقی سنت مرشدی.",
      ],
      zh: [
        "在1399年（2020年）新冠疫情期间，阿米尔·法尔迪发起“居家运动”行动，让祖尔汗内运动员在封锁限制下仍能坚持训练——将古德的节奏与自律适配到居家场景。",
        "同一时期，教育系统祖尔汗内馆与兰格鲁德监狱祖尔汗内馆的体育及矫正活动仍在持续，体现出一种将帕赫拉万视为身体文化与个人修身之道兼而有之的理念——这正是莫尔谢德传统的伦理内核。",
      ],
    } as Localized<string[]>,
  },
];

/* --------------------------------------------------------------------------
 *  CONTENT HELPERS
 * -------------------------------------------------------------------------- */
export const featuredArticles = () => articles.filter((a) => a.featured);
export const featuredHonors = () => honors.filter((h) => h.featured);
export const getArticle = (slug: string) =>
  articles.find((a) => a.slug === slug) || null;
export const allArticleSlugs = () => articles.map((a) => a.slug);
