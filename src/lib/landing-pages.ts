/**
 * Search landing pages (English-only, root paths).
 *
 * Rules for this copy (health / YMYL content):
 * - Answer first, then explain. The clinic is always the source of truth.
 * - No dose guidance, no medical advice, no outcome or success claims.
 * - Describe only what Cove actually does. Never write "private by default" (lock-screen detail hiding is opt-in).
 * - Every page cites public sources and carries a "last reviewed" date.
 */

export const LANDING_LAST_REVIEWED = "2026-12-06";
export const MISSED_INJECTION_POST = "/blog/what-to-do-if-you-miss-an-ivf-injection";
export const STIMS_CALENDAR_PDF = "/ivf-stims-calendar.pdf";

export type LandingSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LandingSource = { label: string; url: string };

export type LandingPage = {
  path: string;
  /** Short name for breadcrumbs and related links. */
  name: string;
  title: string;
  description: string;
  h1: string;
  /** The direct answer, shown first in a highlighted box. */
  answer: string;
  intro: string;
  sections: LandingSection[];
  faqs: { question: string; answer: string }[];
  sources: LandingSource[];
  /** Analytics placement label for the App Store CTA. */
  placement: string;
  ctaHeading: string;
  ctaBody: string;
  /** Optional free download shown above the CTA. */
  download?: { label: string; href: string; note: string };
  /** "en-GB" for the UK page; everything else "en". */
  lang?: "en" | "en-GB";
  /** Side-by-side table for comparison pages. */
  table?: { caption: string; headers: string[]; rows: string[][] };
  /** Shown at the top of comparison pages: we make Cove IVF. */
  disclosure?: string;
};

const SOURCES = {
  nhsIvf: { label: "NHS: IVF overview", url: "https://www.nhs.uk/conditions/ivf/" },
  nhsIvfSteps: { label: "NHS: What happens during IVF", url: "https://www.nhs.uk/conditions/ivf/what-happens/" },
  hfeaIvf: {
    label: "HFEA: In vitro fertilisation (IVF)",
    url: "https://www.hfea.gov.uk/treatments/explore-all-treatments/in-vitro-fertilisation-ivf/",
  },
  hfeaEggFreezing: {
    label: "HFEA: Egg freezing",
    url: "https://www.hfea.gov.uk/treatments/fertility-preservation/egg-freezing/",
  },
  asrm: { label: "ReproductiveFacts.org (American Society for Reproductive Medicine)", url: "https://www.reproductivefacts.org/" },
  appleInterruption: {
    label: "Apple Developer: notification interruption levels",
    url: "https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel",
  },
  androidTimeSensitive: {
    label: "Android Developers: time-sensitive notifications",
    url: "https://developer.android.com/develop/ui/views/notifications/time-sensitive",
  },
  gsttTest: {
    label: "Guy's and St Thomas' NHS: your pregnancy test after IVF",
    url: "https://www.guysandstthomas.nhs.uk/health-information/ivf-treatment/results-your-pregnancy-test",
  },
} satisfies Record<string, LandingSource>;

const CLINIC_FIRST =
  "If something in your plan is unclear, or a dose was missed or taken late, call your clinic. Their instructions come before anything you read here or see in an app.";

export const LANDING_PAGES: LandingPage[] = [
  {
    path: "/ivf-medication-tracker",
    name: "IVF medication tracker",
    title: "IVF Medication Tracker & Injection Reminder App | Cove",
    description:
      "Cove IVF is an IVF medication and injection tracker for iPhone and Android. Photograph your clinic's protocol, confirm every dose, and get reminders that stay until you mark them taken.",
    h1: "An IVF medication tracker that follows your clinic's plan",
    answer:
      "Cove IVF is a mobile app that turns your clinic's medication sheet into confirmed dose and trigger-shot reminders for IVF, IUI, egg freezing and FET. You photograph the protocol, check every drug, dose and time against the sheet, and confirm. Cove then reminds you at each time, and a missed dose stays on screen until you mark it taken.",
    intro:
      "IVF medication schedules change often. A dose goes up after a scan, a new injection is added, or the trigger time arrives by phone call. A generic pill reminder isn't built for that. Cove is built only for clinic-directed fertility treatment.",
    sections: [
      {
        heading: "What Cove tracks",
        paragraphs: ["Everything sits on one schedule, organised by cycle:"],
        bullets: [
          "Stimulation injections, suppression drugs, pills, patches and pessaries, with the dose and unit your clinic wrote",
          "Injection history: time, dose and the injection site you used",
          "Dose changes: update a value once, after you've checked it against your clinic's instructions, and tonight's card, tomorrow's reminder and the log all follow",
          "Medication inventory, so you can see what's running low before a pharmacy order",
          "Appointments, monitoring scans and blood test results",
        ],
      },
      {
        heading: "How the injection reminders work",
        paragraphs: [
          "A reminder fires at the time you set. If you don't confirm it, the dose stays on your Today screen as not taken. It is never quietly dropped. Delivery still depends on your phone's notification permissions and Focus settings, so set a separate backup alarm for anything time-critical, like your trigger shot.",
          "Lock-screen reminders show medication names by default. If you'd rather keep them discreet, you can hide names in Settings → Notifications.",
        ],
      },
      {
        heading: "Your clinic stays in charge",
        paragraphs: [
          "Cove reads your protocol photo into a draft. It doesn't prescribe, choose doses or check whether a dose is medically right. AI reading can make mistakes, so nothing is scheduled until you've compared each value with your clinic's sheet and confirmed it.",
          CLINIC_FIRST,
        ],
      },
    ],
    faqs: [
      {
        question: "Is Cove an IVF injection reminder app?",
        answer:
          "Yes. Cove reminds you at each scheduled medication time, including injections, and keeps a missed dose visible until you mark it taken. It records what your clinic prescribed; it doesn't decide doses.",
      },
      {
        question: "Can Cove read my clinic's medication sheet?",
        answer:
          "You can photograph the sheet and Cove drafts the medications, doses and times. You then check every value against the original and correct anything before saving. The clinic sheet stays the source of truth.",
      },
      {
        question: "What happens if I miss an IVF injection?",
        answer:
          "Contact your clinic straight away. Only your clinic can tell you what to do, because it depends on the medication and your protocol. Cove keeps the missed dose on screen so you can see it, but it won't tell you whether to take it late.",
      },
      {
        question: "Is Cove free?",
        answer:
          "Cove IVF is free to download on the App Store and Google Play and offers auto-renewing subscriptions. The purchase screen shows your local price, billing period and any trial you're eligible for before you pay.",
      },
    ],
    sources: [SOURCES.nhsIvfSteps, SOURCES.hfeaIvf, SOURCES.asrm],
    placement: "landing_medication_tracker",
    ctaHeading: "Put your medication plan in one place.",
    ctaBody: "Photograph your protocol, confirm it, and let Cove handle the reminders.",
  },
  {
    path: "/trigger-shot-reminder",
    name: "Trigger shot reminder",
    title: "Trigger Shot Reminder for IVF: Countdown & Alarm | Cove",
    description:
      "How Cove's IVF trigger shot reminder works: a countdown to the exact time, a reminder that repeats until you confirm, and why you should still set a backup alarm.",
    h1: "A trigger shot reminder you have to confirm",
    answer:
      "Cove counts down to the exact trigger time your clinic gave you, then reminds you until you tap “I've taken it”. On iPhone it arrives as a time-sensitive notification. That isn't a critical alert, so it won't ring through silent mode. Always set a second, independent alarm for your trigger.",
    intro:
      "The trigger shot is usually timed to the exact minute, because egg collection is scheduled from it. Most people set three alarms and still worry. Here's what Cove does, and what it can't do.",
    sections: [
      {
        heading: "How it works",
        paragraphs: [],
        bullets: [
          "Enter the trigger time exactly as your clinic gave it. Cove shows a countdown on your Today screen.",
          "At that time, Cove sends the reminder. If you don't confirm it, it keeps reminding you.",
          "Tap “I've taken it” to confirm. The time is saved to your injection log.",
        ],
      },
      {
        heading: "iPhone: time-sensitive, not a critical alert",
        paragraphs: [
          "Cove uses iOS time-sensitive notifications. They can break through most Focus modes if you allow it, but they follow your ring/silent switch. Apple reserves “critical alerts”, which do sound on silent, for a small set of approved apps. Cove isn't one of them.",
          "What to do: keep your phone's sound on near trigger time, allow Cove's time-sensitive notifications, and set a separate alarm in the Clock app.",
        ],
      },
      {
        heading: "Android: full-screen alarm",
        paragraphs: [
          "On Android, where the full-screen alarm permission is granted, the trigger reminder opens full screen like an alarm clock. Some phones restrict this permission or battery behaviour, so a backup alarm is still the safe choice.",
        ],
      },
      {
        heading: "Why a backup alarm still matters",
        paragraphs: [
          "No app can guarantee a notification arrives. Low battery, Do Not Disturb, a phone update or a revoked permission can all stop it. Cove is a second line of defence, not your only one.",
          CLINIC_FIRST,
        ],
      },
    ],
    faqs: [
      {
        question: "Will Cove's trigger reminder ring if my iPhone is on silent?",
        answer:
          "No. On iPhone, Cove uses time-sensitive notifications, which follow the silent switch. Turn the sound on and set a separate Clock alarm for your trigger time.",
      },
      {
        question: "Does the reminder stop if I ignore it?",
        answer:
          "No. The trigger reminder repeats until you confirm it in the app. Confirming saves the time to your injection log.",
      },
      {
        question: "What if I take my trigger shot at the wrong time?",
        answer:
          "Call your clinic immediately, including their out-of-hours line. Timing matters for egg collection, and only your clinic can advise you.",
      },
      {
        question: "Can I hide the medication name on the lock screen?",
        answer:
          "Yes. Lock-screen reminders show medication names by default. You can hide them in Settings → Notifications.",
      },
    ],
    sources: [SOURCES.appleInterruption, SOURCES.androidTimeSensitive, SOURCES.nhsIvfSteps],
    placement: "landing_trigger_shot",
    ctaHeading: "One less thing to stare at the clock for.",
    ctaBody: "Add your trigger time, keep your backup alarm, and let Cove count down with you.",
  },
  {
    path: "/pio-injection-site-tracker",
    name: "PIO injection site tracker",
    title: "PIO Injection Site Tracker: Progesterone in Oil Log | Cove",
    description:
      "Track progesterone in oil (PIO) injection sites on a body map. Cove logs the site, time and dose for every shot so you can see where you injected last.",
    h1: "A PIO injection site tracker with a body map",
    answer:
      "Cove logs each progesterone in oil (PIO) injection on a body map: which side and site, the time, and the dose your clinic prescribed. Before your next shot you can see where you injected last, so following the rotation your clinic or pharmacy taught you takes less guesswork.",
    intro:
      "PIO injections often run daily for weeks, and after a while every evening starts to blur. “Was yesterday left or right?” is a real question at 9pm. Cove answers it from your log.",
    sections: [
      {
        heading: "What you can log",
        paragraphs: [],
        bullets: [
          "Injection site, tapped on a body map",
          "Time taken, saved when you confirm the reminder",
          "Dose and medication, as prescribed by your clinic",
          "Notes, for anything you want to tell your nurse at the next visit",
        ],
      },
      {
        heading: "Rotation is your clinic's call",
        paragraphs: [
          "Your clinic or specialist pharmacy will show you which sites to use, how to rotate them and how to inject. Cove doesn't choose a site for you or give injection technique advice. It records what you did, so your history is in one place.",
          "If a site is very painful, red, hot or swollen, or you notice a lump that worries you, contact your clinic.",
        ],
      },
      {
        heading: "Works for other injections too",
        paragraphs: [
          "The same site log works for stimulation injections, other progesterone injections and anything else your clinic prescribes. Everything lives in the same injection history.",
          CLINIC_FIRST,
        ],
      },
    ],
    faqs: [
      {
        question: "Is there an app to track PIO injection sites?",
        answer:
          "Cove logs each injection on a body map with the site, time and dose, so you can see where you injected last. It's an iPhone and Android app for IVF and frozen embryo transfer cycles.",
      },
      {
        question: "Does Cove tell me where to inject next?",
        answer:
          "No. Your clinic or pharmacy teaches you the sites and rotation. Cove shows your history so you can follow their plan.",
      },
      {
        question: "Can I log PIO and other injections together?",
        answer:
          "Yes. All injections and medications sit in one schedule and one injection history.",
      },
    ],
    sources: [SOURCES.nhsIvfSteps, SOURCES.hfeaIvf, SOURCES.asrm],
    placement: "landing_pio_site",
    ctaHeading: "Stop guessing left or right.",
    ctaBody: "Log every PIO shot on a body map and see your last site in one tap.",
  },
  {
    path: "/ivf-stims-calendar",
    name: "IVF stims calendar",
    title: "IVF Stims Calendar: Free Printable + App Tracker | Cove",
    description:
      "A free printable IVF stims calendar (PDF) to log injections, times, sites and scans during stimulation, plus an app that updates when your clinic changes a dose.",
    h1: "IVF stims calendar: free printable and app",
    answer:
      "Download our free printable stims calendar to write down each day's medications, times, injection sites and monitoring appointments. If you'd rather not redo it every time your clinic changes a dose, Cove IVF keeps the same calendar on your phone and updates it from one edit.",
    intro:
      "Stimulation usually means daily injections plus frequent scans and blood tests, and the plan can change after each one. A calendar on the fridge helps. Here is one you can print.",
    download: {
      label: "Download the free stims calendar (PDF)",
      href: STIMS_CALENDAR_PDF,
      note: "A4 and US Letter friendly. No email or signup needed.",
    },
    sections: [
      {
        heading: "What's on the printable",
        paragraphs: [],
        bullets: [
          "A 14-day grid with a row per day: date, medication, dose (as your clinic prescribed), time, site and a tick box",
          "Space for monitoring scans and blood tests",
          "A notes column for questions to ask your nurse",
        ],
      },
      {
        heading: "Fill it in from your clinic's plan",
        paragraphs: [
          "Copy medications and doses exactly as your clinic wrote them, and update the sheet whenever they call with a change. The calendar is a record, not a protocol. It doesn't suggest doses or timing.",
        ],
      },
      {
        heading: "When paper stops being enough",
        paragraphs: [
          "Paper is great until the third dose change in a week. In Cove you change a dose once and tonight's card, tomorrow's reminder and your log all update. You also get reminders that stay on screen until you mark a dose taken.",
          CLINIC_FIRST,
        ],
      },
    ],
    faqs: [
      {
        question: "How many days does the stims calendar cover?",
        answer:
          "Fourteen numbered days, so it fits most stimulation phases. If your clinic extends stims, print a second page.",
      },
      {
        question: "Does the calendar tell me what dose to take?",
        answer:
          "No. Write in the doses your clinic prescribed. The calendar is a place to record your plan, not medical advice.",
      },
      {
        question: "Is the printable really free?",
        answer: "Yes. It's a PDF you can download and print. No signup. The Cove app is separate and offers subscriptions.",
      },
    ],
    sources: [SOURCES.nhsIvfSteps, SOURCES.hfeaIvf, SOURCES.asrm],
    placement: "landing_stims_calendar",
    ctaHeading: "Prefer it on your phone?",
    ctaBody: "Cove keeps your stims calendar, reminders and injection log together, and updates them when your plan changes.",
  },
  {
    path: "/two-week-wait",
    name: "Two-week wait",
    title: "Two-Week Wait After IVF: Countdown to Your Test Date | Cove",
    description:
      "Get through the IVF two-week wait with a countdown to your clinic's test date and a one-minute breathing exercise. No symptom predictions, no guessing.",
    h1: "The two-week wait, one day at a time",
    answer:
      "The two-week wait is the time between embryo transfer (or IUI) and the pregnancy test your clinic schedules. Cove counts down to your clinic's test date and has a one-minute breathing exercise for the harder moments. It doesn't interpret symptoms or predict a result.",
    intro:
      "There's nothing to do in the two-week wait except wait, and keep taking your medications as prescribed. That's what makes it hard. Cove keeps it simple: one date, one countdown and one breath at a time.",
    sections: [
      {
        heading: "What Cove gives you in the wait",
        paragraphs: [],
        bullets: [
          "A countdown to the test date your clinic gave you. Cove won't pick one for you.",
          "A one-minute guided breathing exercise, available any time",
          "Your support medications, like progesterone, on the same schedule with reminders",
          "A private journal, if writing it down helps",
        ],
      },
      {
        heading: "Why we don't predict anything",
        paragraphs: [
          "Symptoms in the two-week wait overlap with medication side effects, especially progesterone. No app can tell you from symptoms whether a cycle worked. Testing early can be misleading too, because the hCG trigger can still show on a home test. Your clinic's test date is the one to trust.",
        ],
      },
      {
        heading: "Counting the days",
        paragraphs: [
          "Want to know exactly where you are? Our free days-past-transfer calculator gives you the count (like 7dp5dt) and the days left until your clinic's test.",
          CLINIC_FIRST,
        ],
      },
    ],
    faqs: [
      {
        question: "When should I test after embryo transfer?",
        answer:
          "On the date your clinic gives you. Clinics schedule tests differently, and testing early can give a misleading result, including a false positive from the trigger injection.",
      },
      {
        question: "Can Cove tell me if implantation happened?",
        answer: "No. Cove counts down to your clinic's test date. It doesn't interpret symptoms or predict outcomes.",
      },
      {
        question: "Should I keep taking my medications during the two-week wait?",
        answer:
          "Follow your clinic's instructions exactly, and don't stop or change anything without talking to them. Cove can keep reminding you on the schedule you confirm.",
      },
    ],
    sources: [SOURCES.gsttTest, SOURCES.nhsIvfSteps, SOURCES.hfeaIvf],
    placement: "landing_two_week_wait",
    ctaHeading: "Make the wait a little quieter.",
    ctaBody: "A countdown to your clinic's date, reminders for your support meds, and a minute to breathe.",
  },
  {
    path: "/egg-freezing-tracker",
    name: "Egg freezing tracker",
    title: "Egg Freezing Tracker: Injections, Scans & Reminders | Cove",
    description:
      "Cove supports egg freezing cycles: track stimulation injections, monitoring scans, the trigger shot and your egg collection day in one app for iPhone and Android.",
    h1: "An egg freezing tracker for your stimulation cycle",
    answer:
      "Yes, Cove supports egg freezing cycles. You get the same tools as IVF: a medication schedule from your clinic's protocol, injection reminders, a trigger shot countdown, and your scans, results and egg collection day in one place.",
    intro:
      "Egg freezing uses the same stimulation and egg collection steps as IVF. The eggs are frozen instead of fertilised straight away. The medication side is just as busy, often for people doing it alone, around work.",
    sections: [
      {
        heading: "What you can track",
        paragraphs: [],
        bullets: [
          "Daily stimulation injections with doses and times from your clinic's plan",
          "Injection sites on a body map",
          "Monitoring scans and blood tests",
          "The trigger shot, with a countdown and a reminder you confirm",
          "Your collection day, and notes on what the clinic told you afterwards",
          "Costs, if you're paying privately and want to keep a record",
        ],
      },
      {
        heading: "Separate cycles, kept apart",
        paragraphs: [
          "Many people do more than one round. Cove keeps each cycle's history separate, so you can look back at what happened in each one when you talk to your clinic.",
          CLINIC_FIRST,
        ],
      },
    ],
    faqs: [
      {
        question: "Does Cove work for egg freezing, not just IVF?",
        answer:
          "Yes. Cove supports egg freezing, IVF, IUI and frozen embryo transfer cycles. Choose your cycle type and track the medications and appointments your clinic gives you.",
      },
      {
        question: "Can Cove tell me how many eggs I'll get?",
        answer: "No. Cove doesn't predict results. Your clinic will discuss your scans and outcomes with you.",
      },
    ],
    sources: [SOURCES.hfeaEggFreezing, SOURCES.nhsIvfSteps, SOURCES.asrm],
    placement: "landing_egg_freezing",
    ctaHeading: "Freezing your eggs? Keep the plan in your pocket.",
    ctaBody: "Injections, scans, the trigger and collection day, all in one calm place.",
  },
  {
    path: "/frozen-embryo-transfer",
    name: "Frozen embryo transfer tracker",
    title: "Frozen Embryo Transfer (FET) Tracker & Medication App | Cove",
    description:
      "Track your frozen embryo transfer (FET) cycle: estrogen and progesterone schedules, PIO injection sites, transfer day and a countdown to your clinic's test.",
    h1: "A frozen embryo transfer (FET) tracker",
    answer:
      "Cove supports frozen embryo transfer cycles. Add the estrogen, progesterone and other medications from your clinic's FET plan, get reminders, log injection sites on a body map, and count down from transfer day to your clinic's test date.",
    intro:
      "An FET cycle is often lighter on scans than a fresh cycle, but heavy on daily medications. Pills, patches, pessaries or progesterone in oil, sometimes all at once, for weeks.",
    sections: [
      {
        heading: "What Cove helps with during an FET",
        paragraphs: [],
        bullets: [
          "A schedule built from your clinic's FET protocol, confirmed by you",
          "Reminders for each medication. A missed dose stays on screen until you mark it taken.",
          "PIO and other injection sites on a body map",
          "Lining scans and blood tests alongside your medications",
          "Transfer day, then a countdown to your clinic's pregnancy test",
          "Embryo records: the details your clinic shared, kept with your cycle",
        ],
      },
      {
        heading: "Natural, modified and medicated FETs",
        paragraphs: [
          "Clinics run FETs in different ways. Some follow your natural cycle, others use medications to prepare the lining. Cove doesn't choose an approach. It records the plan your clinic gives you, whatever it looks like.",
          CLINIC_FIRST,
        ],
      },
    ],
    faqs: [
      {
        question: "Can I track progesterone in oil injections for FET in Cove?",
        answer:
          "Yes. Add PIO from your clinic's plan, get reminders, and log each injection site on a body map.",
      },
      {
        question: "How do I count days past a frozen transfer?",
        answer:
          "Transfer day is day 0, and time spent frozen doesn't count. Our free days-past-transfer calculator does it for you.",
      },
      {
        question: "Does Cove predict whether my FET will work?",
        answer: "No. Cove organises your treatment. It doesn't predict outcomes or interpret symptoms.",
      },
    ],
    sources: [SOURCES.hfeaIvf, SOURCES.nhsIvfSteps, SOURCES.gsttTest],
    placement: "landing_fet",
    ctaHeading: "Weeks of meds, one calm schedule.",
    ctaBody: "Track every FET medication and count down to your clinic's test date.",
  },
  {
    path: "/uk",
    name: "IVF app for the UK",
    lang: "en-GB",
    title: "IVF Tracker App UK: Injections, Egg Collection & NHS Cycles | Cove",
    description:
      "An IVF tracker app for UK patients, on the NHS or private: log your injections, scans, trigger and egg collection, and keep your clinic's plan in one place.",
    h1: "An IVF tracker app for UK patients",
    answer:
      "Cove IVF is an app for iPhone and Android for organising IVF in the UK, whether your cycle is NHS-funded or private. Photograph your clinic's medication sheet, confirm it, and Cove reminds you about each injection and keeps your scans, trigger and egg collection on one calendar.",
    intro:
      "UK clinics hand you a lot of paper: a drug schedule, a scan timetable, consent forms and a phone number for the nurse. Cove keeps the parts you need day to day in one place, in the words your clinic uses.",
    sections: [
      {
        heading: "What you can keep track of",
        paragraphs: [],
        bullets: [
          "Injections and other medicines, with the doses your clinic prescribed",
          "Baseline and monitoring scans, and blood tests",
          "Your trigger injection, with a countdown and a reminder you confirm",
          "Egg collection and embryo transfer days",
          "Embryo updates from the lab, as your clinic tells you",
          "Costs, if you're self-funding or paying for add-ons",
        ],
      },
      {
        heading: "NHS and private cycles",
        paragraphs: [
          "NHS funding rules differ by area, and private clinics each run things their own way. Cove doesn't need to know which. It records the plan your clinic gives you. For clinic information and success data, the HFEA, the UK's fertility regulator, is the place to look.",
        ],
      },
      {
        heading: "Reminders on your phone",
        paragraphs: [
          "On iPhone, reminders arrive as time-sensitive notifications and follow your silent switch. On Android, the trigger reminder can open full screen where permitted. Either way, keep a separate alarm for your trigger. Medication names show on the lock screen unless you hide them in Settings → Notifications.",
          "If something in your plan is unclear, or a dose was missed or taken late, ring your clinic or their out-of-hours line. Their instructions come before anything you read here or see in an app.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Cove work with NHS IVF clinics?",
        answer:
          "Cove isn't connected to any clinic system. You photograph or type in your clinic's plan, NHS or private, and confirm it yourself.",
      },
      {
        question: "Does Cove use UK terms like egg collection?",
        answer:
          "You can name appointments and medicines exactly as your clinic does. This page uses UK terms; parts of the app may use US terms such as “retrieval”.",
      },
      {
        question: "Is my data stored securely?",
        answer:
          "Your data is encrypted in transit and at rest. Cove doesn't sell treatment details or use them for advertising. See our privacy policy for the full detail.",
      },
    ],
    sources: [SOURCES.hfeaIvf, SOURCES.nhsIvf, SOURCES.nhsIvfSteps],
    placement: "landing_uk",
    ctaHeading: "Your clinic's plan, in your pocket.",
    ctaBody: "Injections, scans, trigger and egg collection, organised and reminded.",
  },
];


const DISCLOSURE =
  "We make Cove IVF, so read this with that in mind. Competitor details come from each app's own App Store or Google Play listing and website as of December 2026. Apps change often, so check each current listing before you choose.";

const COVE_FACTS = {
  capture: "Photograph, type or dictate your clinic's medication sheet; confirm every line before anything is scheduled",
  trigger: "Countdown plus a reminder that repeats until you confirm it",
  tone: "No good/bad colouring of results and no outcome predictions",
  partner: "Partner Mode: share selected appointments and support requests with one person",
  platforms: "iPhone and Android, 9 app languages",
  price: "Free download; subscriptions from $12.99/month or $29.99 every 6 months (US)",
};

const COMPARISON_SOURCES = {
  embie: { label: "Embie on the App Store", url: "https://apps.apple.com/app/id1534576863" },
  embraya: { label: "Embraya on the App Store", url: "https://apps.apple.com/app/id6753602848" },
  berry: { label: "Berry Fertility Tracker on the App Store", url: "https://apps.apple.com/app/id6444190877" },
  berryLaunch: {
    label: "Business Wire: Berry Fertility relaunches its app (June 2025)",
    url: "https://www.businesswire.com/news/home/20250605822355/en/Berry-Fertility-Launches-Revamped-App-Amid-39-Jump-in-Egg-Freezing-Year-on-Year",
  },
  alife: { label: "Alife Health on the App Store", url: "https://apps.apple.com/app/id6446295104" },
  naula: { label: "Naula on the App Store", url: "https://apps.apple.com/app/id1120925898" },
  coveIos: { label: "Cove IVF on the App Store", url: "https://apps.apple.com/app/id6788749556" },
  covePlay: { label: "Cove IVF on Google Play", url: "https://play.google.com/store/apps/details?id=com.mohamedamer.cove" },
} satisfies Record<string, LandingSource>;

const NOT_LISTED = "Not described on its listing; check the app";

function versusPage(opts: {
  slug: string;
  rival: string;
  rivalSource: LandingSource;
  extraSources?: LandingSource[];
  rivalSummary: string;
  rivalStrengths: string[];
  rivalColumn: { capture: string; trigger: string; tone: string; partner: string; platforms: string; price: string };
  chooseRival: string;
  placement: string;
}): LandingPage {
  const { rival } = opts;
  return {
    path: `/cove-ivf-vs-${opts.slug}`,
    name: `Cove IVF vs ${rival}`,
    title: `Cove IVF vs ${rival}: IVF Tracker Apps Compared (2026)`,
    description: `An honest comparison of Cove IVF and ${rival} for tracking IVF medications, injections and appointments: features, platforms and pricing, side by side.`,
    h1: `Cove IVF vs ${rival}`,
    disclosure: DISCLOSURE,
    answer: `Both help you organise fertility treatment. Cove IVF is built around getting your clinic's medication sheet into confirmed reminders: you photograph, type or dictate the protocol, confirm each line, and the trigger shot reminder repeats until you confirm it. ${opts.rivalSummary} Pick the one whose main strength matches what's hardest for you right now.`,
    intro: `People in treatment often try two or three apps before settling on one. Here is what each app says it does, side by side, with no outcome claims for either.`,
    table: {
      caption: `Cove IVF and ${rival} compared`,
      headers: ["", "Cove IVF", rival],
      rows: [
        ["Getting your protocol in", COVE_FACTS.capture, opts.rivalColumn.capture],
        ["Trigger shot", COVE_FACTS.trigger, opts.rivalColumn.trigger],
        ["Results and tone", COVE_FACTS.tone, opts.rivalColumn.tone],
        ["Partner support", COVE_FACTS.partner, opts.rivalColumn.partner],
        ["Platforms", COVE_FACTS.platforms, opts.rivalColumn.platforms],
        ["Price", COVE_FACTS.price, opts.rivalColumn.price],
      ],
    },
    sections: [
      {
        heading: `What ${rival} does well`,
        paragraphs: [`According to its own listing and website:`],
        bullets: opts.rivalStrengths,
      },
      {
        heading: "What Cove IVF focuses on",
        paragraphs: [],
        bullets: [
          "Your clinic's sheet, not a template: photo, typing or voice, then line-by-line confirmation before anything is scheduled",
          "Missed doses stay on screen until you mark them taken; they're never quietly dropped",
          "A trigger shot reminder that repeats until you confirm it (still set a backup alarm)",
          "Injection sites on a body map, medication inventory, appointments, lab results and embryo records",
          "IVF, IUI, egg freezing and frozen embryo transfer cycles",
          "Partner Mode, and 9 app languages on iPhone and Android",
        ],
      },
      {
        heading: "Which one should you choose?",
        paragraphs: [
          `Choose ${rival} if ${opts.chooseRival}`,
          "Choose Cove IVF if your biggest worry is getting a changing medication schedule right, night after night, and you want reminders that don't let a dose slip by unnoticed.",
          "Whichever app you use, your clinic's instructions are the source of truth. Neither app replaces your clinic or gives medical advice.",
        ],
      },
    ],
    faqs: [
      {
        question: `Is Cove IVF a good alternative to ${rival}?`,
        answer: `It can be, if medication tracking and reminders are your priority. Cove IVF turns your clinic's medication sheet into confirmed dose and trigger-shot reminders. ${rival} has different strengths, described above. Try both. Each is free to download.`,
      },
      {
        question: `Can I move my data from ${rival} to Cove IVF?`,
        answer:
          "There's no direct import. The quickest way is to photograph your current clinic medication sheet in Cove IVF and confirm each line.",
      },
      {
        question: "Do either of these apps give medical advice?",
        answer: "No. Both are organisational tools. Follow your clinic's instructions and contact them with any medical question.",
      },
    ],
    sources: [opts.rivalSource, ...(opts.extraSources ?? []), COMPARISON_SOURCES.coveIos, COMPARISON_SOURCES.covePlay],
    placement: opts.placement,
    ctaHeading: "Try Cove IVF with your own protocol.",
    ctaBody: "Photograph your clinic's sheet, confirm it, and see your plan as reminders in a few minutes.",
  };
}

export const COMPARISON_PAGES: LandingPage[] = [
  versusPage({
    slug: "embie",
    rival: "Embie",
    rivalSource: COMPARISON_SOURCES.embie,
    rivalSummary:
      "Embie, according to its listing, focuses on a medication and appointment calendar, cycle reports that summarise past cycles, egg and embryo reports, and a community for sharing experiences.",
    rivalStrengths: [
      "A calendar for IVF appointments and medications",
      "Tracking of diagnosis, treatment cycles, and egg and embryo reports",
      "Custom reports that summarise each previous cycle",
      "A community feature for sharing experiences with other users",
    ],
    rivalColumn: {
      capture: "Log medications and appointments in its calendar",
      trigger: NOT_LISTED,
      tone: NOT_LISTED,
      partner: NOT_LISTED,
      platforms: "iPhone (check Google Play for Android)",
      price: "Free download with subscriptions (see listing)",
    },
    chooseRival: "cycle-by-cycle reports and a built-in community matter most to you.",
    placement: "compare_embie",
  }),
  versusPage({
    slug: "embraya",
    rival: "Embraya",
    rivalSource: COMPARISON_SOURCES.embraya,
    rivalSummary:
      "Embraya, according to its listing, offers guided scheduling, reminders, medication inventory and injection side rotation, with support for multiple cycles and treatment milestones.",
    rivalStrengths: [
      "Guided scheduling and reminders",
      "Medication inventory tracking and injection side rotation",
      "Switching between cycles while keeping past treatments and results organised",
      "Milestones that mark progress points during treatment",
      "Built by IVF patients, according to the company",
    ],
    rivalColumn: {
      capture: "Guided scheduling (see listing)",
      trigger: NOT_LISTED,
      tone: "Milestones to mark progress (see listing)",
      partner: NOT_LISTED,
      platforms: "iPhone (check Google Play for Android)",
      price: "Free download with subscriptions (see listing)",
    },
    chooseRival: "guided scheduling and milestone tracking suit how you like to plan.",
    placement: "compare_embraya",
  }),
  versusPage({
    slug: "berry",
    rival: "Berry",
    rivalSource: COMPARISON_SOURCES.berry,
    extraSources: [COMPARISON_SOURCES.berryLaunch],
    rivalSummary:
      "Berry Fertility Tracker, according to its listing and launch announcement, offers step-by-step treatment guides, medication tracking with barcode scanning, milestone calendars, a glossary, shared access for a support partner and chat with the Berry team.",
    rivalStrengths: [
      "Step-by-step guides for IVF, IUI, egg freezing and embryo transfer",
      "Medication tracking, including barcode scanning",
      "Milestone calendars and a fertility glossary",
      "Shareable access for a support partner",
      "Chat with the Berry team for treatment questions and emotional support",
    ],
    rivalColumn: {
      capture: "Medication tracking with barcode scanning",
      trigger: NOT_LISTED,
      tone: NOT_LISTED,
      partner: "Shareable access for a support partner",
      platforms: "iPhone and Android",
      price: "Free and premium plans (see listing)",
    },
    chooseRival: "you want treatment guides and the option to chat with a support team.",
    placement: "compare_berry",
  }),
  {
    path: "/best-ivf-apps",
    name: "Best IVF apps",
    title: "Best IVF Apps in 2026: Trackers Compared Fairly | Cove IVF",
    description:
      "A fair list of IVF tracking apps in 2026: Cove IVF, Embie, Embraya, Berry, Alife Health and Naula, with what each one is built for and how to choose.",
    h1: "The best IVF apps in 2026, compared fairly",
    disclosure: DISCLOSURE,
    answer:
      "There's no single best IVF app. It depends on what's hardest for you. For getting a changing medication schedule into reminders, look at Cove IVF, Embraya or Naula. For treatment guides and team chat, look at Berry. For cycle reports and community, look at Embie. Alife Health, according to its listing, adds detailed medication alarms. All are free to download, so try two with your own protocol.",
    intro: "We make Cove IVF, so we put it first, and we've tried to describe every app here the way it describes itself.",
    table: {
      caption: "IVF apps and what each focuses on",
      headers: ["App", "Built around", "Platforms"],
      rows: [
        ["Cove IVF", "Clinic medication sheet → confirmed dose and trigger-shot reminders; IVF, IUI, egg freezing, FET", "iPhone, Android"],
        ["Embie", "Medication and appointment calendar, cycle reports, community", "iPhone (check Google Play)"],
        ["Embraya", "Guided scheduling, reminders, inventory, injection side rotation, milestones", "iPhone (check Google Play)"],
        ["Berry Fertility Tracker", "Treatment guides, medication tracking with barcode scanning, partner access, team chat", "iPhone, Android"],
        ["Alife Health", "Medication alarms and reminders with dose details and notes", "iPhone (check Google Play)"],
        ["Naula", "Medication reminders and alerts for dates and times", "iPhone (check Google Play)"],
      ],
    },
    sections: [
      {
        heading: "How to choose",
        paragraphs: [],
        bullets: [
          "Start with your hardest problem: remembering doses, understanding treatment steps, or feeling less alone",
          "Test it with your real protocol for a few days before relying on it",
          "Check how reminders behave on your phone with silent mode on, and keep a backup alarm for the trigger",
          "Read the privacy policy, because these apps hold health data",
          "Check the current store listing for price, platforms and features",
        ],
      },
      {
        heading: "What none of these apps should do",
        paragraphs: [
          "An IVF app should never replace your clinic, choose your doses or predict whether a cycle will work. If an app's advice ever conflicts with your clinic's instructions, follow your clinic.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there a free IVF tracker app?",
        answer:
          "All the apps listed are free to download. Most offer paid subscriptions for full features. Check each listing for what's included for free.",
      },
      {
        question: "Which IVF app has the best injection reminders?",
        answer:
          "Test them with silent mode on. Cove IVF keeps a missed dose on screen until you mark it taken and repeats the trigger reminder until you confirm it. Alife Health, Embraya and Naula also describe medication reminders on their listings.",
      },
      {
        question: "Can an IVF app tell me if my cycle will work?",
        answer: "No. Outcomes depend on many medical factors only your clinic can assess. Be wary of any app that suggests otherwise.",
      },
    ],
    sources: [
      COMPARISON_SOURCES.coveIos,
      COMPARISON_SOURCES.embie,
      COMPARISON_SOURCES.embraya,
      COMPARISON_SOURCES.berry,
      COMPARISON_SOURCES.alife,
      COMPARISON_SOURCES.naula,
    ],
    placement: "compare_best_apps",
    ctaHeading: "Medication schedule your biggest worry?",
    ctaBody: "Try Cove IVF with your own clinic sheet. It's free to download.",
  },
];

/** Every search landing page, including comparisons. */
export const ALL_LANDING_PAGES: LandingPage[] = [...LANDING_PAGES, ...COMPARISON_PAGES];

export function landingPage(path: string): LandingPage {
  const page = ALL_LANDING_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`Unknown landing page: ${path}`);
  return page;
}
