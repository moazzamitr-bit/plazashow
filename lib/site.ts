import type { IconName } from "@/components/icons";

/**
 * Plaza Show teaser copy and launch settings.
 *
 * Change the launch moment here. Keep the ISO timestamp and the Persian
 * label in sync. The timestamp must include a timezone offset — +03:30 is
 * Tehran. The countdown reads LAUNCH_DATE; the sentence on the page reads
 * LAUNCH_DATE_LABEL.
 */
export const LAUNCH_DATE = "2027-03-20T20:00:00+03:30";
export const LAUNCH_DATE_LABEL = "۲۹ اسفند ۱۴۰۵، ساعت ۲۰:۰۰ به وقت تهران";

/** Absolute origin used for Open Graph and JSON-LD. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://plazashow.example";

/**
 * Paste an embed URL (Aparat, YouTube, or any player) to replace the
 * teaser placeholder. Leave null until the film is public.
 */
export const TEASER_EMBED_URL: string | null = null;

export const POSTER = {
  src: "/poster.jpg",
  width: 1280,
  height: 720,
  alt: "پوستر تیزر پلازا شو: سه مجری در مه، مهمانی با کلاه در پس‌زمینه، چراغ خودرو و نوشتهٔ Coming Soon",
} as const;

export const site = {
  nameFa: "پلازا شو",
  nameEn: "PLAZA SHOW",
  title: "پلازا شو | PLAZA SHOW — به‌زودی",
  description:
    "پلازا شو مجموعهٔ چندقسمتی خودرویی است؛ نقد و بررسی، تست، چالش و ماجراجویی روی جاده. به‌زودی از تلویزیون، نمایش خانگی و شبکه‌های اجتماعی.",
  tagline: "نقد بی‌پرده. تست واقعی. ماجرا روی جاده.",
  support:
    "مجموعهٔ چندقسمتی خودرویی؛ به‌زودی از تلویزیون، نمایش خانگی و شبکه‌های اجتماعی.",
  badge: "به‌زودی",
  notifyCta: "خبرم کن",
  teaserCta: "تماشای تیزر",
} as const;

export const nav = [
  { href: "#about", label: "درباره" },
  { href: "#presenters", label: "مجری‌ها" },
  { href: "#format", label: "قسمت‌ها" },
  { href: "#watch", label: "پخش" },
  { href: "#teaser", label: "تیزر" },
] as const;

export const countdownCopy = {
  days: "روز",
  hours: "ساعت",
  minutes: "دقیقه",
  seconds: "ثانیه",
  expired:
    "موعد این شمارش معکوس رسیده است. خبر پخش را همین صفحه دنبال کنید.",
  prefix: "تا",
} as const;

export const about = {
  eyebrow: "دربارهٔ برنامه",
  title: "جاده، صحنهٔ اصلی است",
  lead: "پلازا شو جایی است که خودرو از ویترین بیرون می‌آید و وسط مسیر حرف می‌زند.",
  paragraphs: [
    "یک مجموعهٔ چندقسمتی که قرار است از تلویزیون، پلتفرم‌های نمایش خانگی و شبکه‌های اجتماعی پخش شود. در هر قسمت خودرو را زیر ذره‌بین می‌گذاریم، به چالش می‌کشیم و با آن به جاده می‌زنیم؛ از نقد طراحی و عملکرد تا رقابتی که قرار نیست آرام بماند.",
    "این‌جا خبری از تعریف آماده نیست. اگر ماشینی خوب باشد، دلیلش را نشان می‌دهیم. اگر ادعا از واقعیت جلو بزند، همان روی آسفالت معلوم می‌شود. سفرهای جاده‌ای و دردسرهای مجری‌ها هم از خود قصه جدا نمی‌شوند.",
  ],
  pillars: [
    {
      title: "نقد بی‌تعارف",
      text: "طراحی، کابین و کیفیت ساخت، بدون جملهٔ تبلیغاتی.",
    },
    {
      title: "تست واقعی",
      text: "شتاب، ترمز، هندلینگ و مصرف؛ روی مسیر، نه روی کاغذ.",
    },
    {
      title: "چالش و سفر",
      text: "رقابت، جادهٔ طولانی و اتفاق‌هایی که در استودیو نمی‌افتند.",
    },
    {
      title: "پخش چندسکویی",
      text: "تلویزیون، نمایش خانگی و شبکه‌های اجتماعی. جزئیات پخش به‌زودی.",
    },
  ],
} as const;

export type Presenter = {
  role: string;
  caption: string;
  mysterious: boolean;
  /** Crop of the landscape poster inside a portrait card. */
  crop: { left: string; top: string };
};

export const presenters = {
  eyebrow: "مجری‌ها",
  title: "چهار سایه، یک برنامه",
  text: "سه مجری و یک مهمان که هنوز از مه بیرون نیامده‌اند. چهره‌ها و نام‌ها به‌زودی رونمایی می‌شوند.",
  swipeHint: "برای دیدن هر چهار کارت، به طرفین بکشید.",
  cards: [
    {
      role: "مجری",
      caption: "به‌زودی رونمایی می‌شود",
      mysterious: false,
      crop: { left: "-48%", top: "-10%" },
    },
    {
      role: "مجری",
      caption: "به‌زودی رونمایی می‌شود",
      mysterious: false,
      crop: { left: "-156%", top: "-12%" },
    },
    {
      role: "مجری",
      caption: "به‌زودی رونمایی می‌شود",
      mysterious: false,
      crop: { left: "-278%", top: "-10%" },
    },
    {
      role: "مهمان مرموز",
      caption: "به‌زودی رونمایی می‌شود",
      mysterious: true,
      crop: { left: "-200%", top: "-24%" },
    },
  ] satisfies Presenter[],
} as const;

export type FormatItem = {
  icon: IconName;
  title: string;
  text: string;
};

export const format = {
  eyebrow: "قالب قسمت",
  title: "هر قسمت چند جور هیجان دارد",
  text: "یک قسمت پلازا شو فقط یک تست سرعت نیست. نقد، مسیر، رقابت و پشت دوربین کنار هم می‌نشینند.",
  items: [
    {
      icon: "review",
      title: "نقد و بررسی",
      text: "طراحی، کابین و آن جزئیاتی که در تبلیغ دیده نمی‌شود. اگر چیزی نسازد، همان‌جا می‌گوییم.",
    },
    {
      icon: "test",
      title: "تست عملکرد",
      text: "شتاب، ترمز، هندلینگ و مصرف. ادعا را روی مسیر می‌سنجیم، نه در جدول مشخصات.",
    },
    {
      icon: "challenge",
      title: "چالش",
      text: "رقابت‌هایی که قانون‌شان همان لحظه عوض می‌شود و خودرو را به دردسر واقعی می‌اندازد.",
    },
    {
      icon: "trip",
      title: "سفر جاده‌ای",
      text: "مسیر طولانی، مقصد تازه، و قصه‌هایی که فقط وقتی چرخ می‌چرخد ساخته می‌شوند.",
    },
    {
      icon: "guest",
      title: "مهمان قسمت",
      text: "متخصص، راننده یا چهره‌ای که معادلهٔ آن قسمت را به‌هم می‌ریزد. نام‌ها به‌زودی.",
    },
    {
      icon: "backstage",
      title: "پشت‌صحنه",
      text: "حرف‌هایی که بعد از قطع دوربین مانده؛ کوتاه، تند و بی‌فیلتر.",
    },
  ] satisfies FormatItem[],
} as const;

export type WatchChannel = {
  icon: IconName;
  title: string;
  text: string;
  note: string;
};

export const watch = {
  eyebrow: "پخش",
  title: "هر جا که شما هستید",
  text: "پلازا شو فقط مال صفحهٔ تلویزیون نیست. نام شبکه، پلتفرم و ساعت پخش به‌محض قطعی شدن همین‌جا اعلام می‌شود.",
  channels: [
    {
      icon: "tv",
      title: "تلویزیون",
      text: "پخش تلویزیونی قسمت‌ها. شبکه و ساعت هنوز اعلام نشده است.",
      note: "جزئیات پخش به‌زودی",
    },
    {
      icon: "vod",
      title: "نمایش خانگی",
      text: "نسخهٔ کامل قسمت‌ها روی یک پلتفرم VOD. نام پلتفرم را به‌محض قرارداد همین‌جا می‌نویسیم.",
      note: "نام پلتفرم به‌زودی",
    },
    {
      icon: "social",
      title: "شبکه‌های اجتماعی",
      text: "تیزر، برش صحنه‌ها و خبر رونمایی، همان‌جایی که مخاطب از قبل هست.",
      note: "پیوند صفحه‌ها به‌زودی",
    },
  ] satisfies WatchChannel[],
} as const;

export const teaser = {
  eyebrow: "تیزر",
  title: "یک نگاه، قبل از چراغ سبز",
  text: "تیزر رسمی هنوز منتشر نشده. به محض آماده شدن، همین قاب پخشش می‌کند.",
  frameLabel: "جای پخش تیزر",
  soon: "تیزر هنوز منتشر نشده",
  cta: "وقتی آماده شد خبرم کن",
} as const;

export const notify = {
  eyebrow: "خبرم کن",
  title: "تاریخ پخش را از دست نده",
  text: "نام و راه تماس را بگذارید. وقتی تاریخ پخش، رونمایی مجری‌ها یا تیزر قطعی شد، خبرتان می‌کنیم.",
  nameLabel: "نام",
  contactLabel: "موبایل یا ایمیل",
  namePlaceholder: "نام شما",
  contactPlaceholder: "09123456789 / name@email.com",
  submit: "ثبت و خبرم کن",
  pending: "در حال ثبت…",
  successTitle: "ثبت شد",
  successText:
    "به‌محض مشخص شدن تاریخ پخش و انتشار تیزر، از همین راه با شما در تماس می‌مانیم.",
  again: "ثبت یک راه تماس دیگر",
  required: "الزامی",
} as const;

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  icon: IconName;
};

export const socialLinks = [
  {
    id: "instagram",
    label: "اینستاگرام",
    href: "https://instagram.com/",
    icon: "camera",
  },
  {
    id: "youtube",
    label: "یوتیوب",
    href: "https://youtube.com/",
    icon: "play",
  },
  {
    id: "telegram",
    label: "تلگرام",
    href: "https://telegram.org/",
    icon: "send",
  },
  {
    id: "x",
    label: "ایکس",
    href: "https://x.com/",
    icon: "at",
  },
] as const satisfies readonly SocialLink[];

export const footer = {
  blurb:
    "نقد، تست و ماجراجویی روی جاده. به‌زودی از تلویزیون، نمایش خانگی و شبکه‌های اجتماعی.",
  rights: "پلازا شو. همهٔ حقوق محفوظ است.",
  note: "تاریخ پخش، نام شبکه و پلتفرم هنوز نهایی نشده و به‌محض مشخص شدن در همین صفحه می‌آید.",
  navLabel: "بخش‌ها",
  socialLabel: "شبکه‌ها",
} as const;

export const ribbon = ["نقد", "تست", "چالش", "سفر جاده‌ای", "پشت‌صحنه"] as const;
