import { createFileRoute } from "@tanstack/react-router";
import { BackgroundBlobs, Footer, Header } from "@/components/site-chrome";
import { absoluteUrl, breadcrumbSchema, canonical, pageMeta } from "@/lib/seo";

/**
 * /facts — answer-first, quotable fact sheet for people, journalists and AI
 * assistants. English only. Keep in sync with public/llms.txt and the FAQ.
 * Update LAST_UPDATED whenever a fact changes.
 */

const path = "/facts";
const LAST_UPDATED = "2026-12-06";
const LAST_UPDATED_LABEL = "6 December 2026";
const APP_STORE_LISTING = "https://apps.apple.com/app/id6788749556";
const GOOGLE_PLAY_LISTING = "https://play.google.com/store/apps/details?id=com.mohamedamer.cove";

export const ENTITY_LINE =
  "Cove IVF is a mobile app that turns your clinic's medication sheet into confirmed dose and trigger-shot reminders for IVF, IUI, egg freezing and FET.";

const title = "Cove IVF facts: what it is, who makes it, platforms and privacy";
const description = ENTITY_LINE;

type Fact = { label: string; value: string };

const KEY_FACTS: Fact[] = [
  { label: "Name", value: "Cove IVF (App Store title: Cove IVF Tracker)" },
  { label: "What it is", value: "A patient app that organizes fertility treatment: medication schedule, reminders, injections, appointments, bloodwork, embryo updates and costs." },
  { label: "Treatments", value: "IVF (including ICSI), IUI, egg freezing and frozen embryo transfer (FET)" },
  { label: "Maker", value: "Mohamed Amer, independent developer" },
  { label: "Platforms", value: "iPhone (App Store) and Android (Google Play), with the same features, prices and languages" },
  { label: "Price", value: "Free to download; features require a subscription: $12.99/month, $39.99 every 6 months, or $64.99/year (USD; local prices may vary by country). The 6-month plan includes a 3-day free trial." },
  { label: "App languages", value: "English, Arabic, German, French, Spanish, Hebrew, Japanese, Portuguese, Simplified Chinese" },
  { label: "Website", value: "www.coveivf.life" },
  { label: "Contact", value: "coveivf@gmail.com" },
];

const FEATURES: string[] = [
  "Medication sheet capture by photo, typing or voice. Cove drafts a schedule and you confirm it line by line against your clinic's sheet before it is saved.",
  "Daily dose reminders, with optional generic lock-screen text that hides medication names.",
  "Trigger-shot reminder that repeats until you confirm it. On iPhone it is a time-sensitive notification, not a critical alert; on Android it can show full-screen. Set a backup alarm too.",
  "Injection-site body map for recording and rotating sites.",
  "Appointments.",
  "Bloodwork and scan log: E2, LH, P4, FSH, lining and follicles, as your clinic reports them.",
  "Retrieval-to-embryo report and a day-by-day embryo timeline.",
  "Medications on hand, treatment costs, journal and water intake.",
  "Two-week-wait countdown with a 1-minute breathing exercise. No predictions.",
  "Partner Mode: share only the phase and appointments you choose.",
  "Cycle Pal: optional one-to-one chat with someone who speaks your language, only after both of you accept.",
];

const DOES_NOT: string[] = [
  "Give medical advice, diagnose, or predict outcomes or success chances.",
  "Decide, calculate, suggest or change doses. Your clinic decides; Cove records what your clinic says.",
  "Colour lab results or embryo grades as “good” or “bad”.",
  "Connect to clinic portals or electronic health records.",
  "Work as a period, ovulation or trying-to-conceive tracker.",
];

const PRIVACY: string[] = [
  "Treatment data is encrypted in transit and at rest.",
  "Health and treatment data is not sold and not shared for advertising. No in-app ads.",
  "An attribution tool (AppsFlyer) measures which campaigns bring installs. It does not receive medications, labs or journal entries.",
  "Medication-sheet photos are processed to build your draft schedule and are not kept afterwards.",
  "Reminders show medication names by default; you can switch to generic lock-screen text in Settings.",
  "Cycle Pal messages are not end-to-end encrypted.",
  "You can delete your account and data inside the app.",
];

export const Route = createFileRoute("/facts")({
  head: () => ({
    meta: [
      ...pageMeta({ title, description, path }),
      { name: "last-modified", content: LAST_UPDATED },
    ],
    links: [canonical(path)],
  }),
  component: FactsPage,
});

function FactsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name: title,
        description,
        inLanguage: "en",
        dateModified: LAST_UPDATED,
        about: { "@id": `${absoluteUrl(path)}#app` },
      },
      {
        "@type": "MobileApplication",
        "@id": `${absoluteUrl(path)}#app`,
        name: "Cove IVF",
        alternateName: "Cove IVF Tracker",
        description: ENTITY_LINE,
        operatingSystem: "iOS, Android",
        applicationCategory: "HealthApplication",
        url: "https://www.coveivf.life/",
        downloadUrl: [APP_STORE_LISTING, GOOGLE_PLAY_LISTING],
        sameAs: [APP_STORE_LISTING, GOOGLE_PLAY_LISTING],
        offers: [
          { "@type": "Offer", name: "Monthly", price: "12.99", priceCurrency: "USD" },
          { "@type": "Offer", name: "6 months (3-day free trial)", price: "39.99", priceCurrency: "USD" },
          { "@type": "Offer", name: "Yearly", price: "64.99", priceCurrency: "USD" },
        ],
        author: { "@type": "Person", name: "Mohamed Amer" },
      },
      breadcrumbSchema([{ name: "Cove IVF", path: "/" }, { name: "Facts" }]),
    ],
  };

  return (
    <div className="relative min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BackgroundBlobs />
      <Header />
      <main className="relative z-10 mx-auto max-w-3xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20">
        <p className="font-mono-tnum text-[11px] uppercase tracking-widest text-muted">Cove IVF · Fact sheet</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-plum sm:text-5xl">Cove IVF facts</h1>
        <p className="mt-6 text-lg leading-relaxed text-plum">
          <strong>{ENTITY_LINE}</strong> You photograph, type or dictate the sheet your clinic gives you, confirm each line, and Cove
          reminds you of every dose until you mark it done. It also keeps injection sites, appointments, bloodwork, embryo updates,
          costs and notes for the whole cycle in one place. Cove IVF is made by Mohamed Amer, an independent developer. It is
          available on iPhone and Android. It does not give medical advice or make dose decisions.
        </p>
        <p className="mt-4 text-sm text-muted">
          Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time>. Not to be confused with Cove Collective,
          &ldquo;Cove: Private Period Tracker&rdquo; or Solacove.
        </p>

        <section className="mt-12" aria-labelledby="key-facts">
          <h2 id="key-facts" className="font-display text-2xl font-semibold text-plum">Key facts</h2>
          <dl className="mt-5 divide-y divide-line/70 rounded-2xl border border-line/70 bg-blush/60">
            {KEY_FACTS.map((f) => (
              <div key={f.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="text-sm font-semibold text-plum">{f.label}</dt>
                <dd className="text-sm leading-relaxed text-plum/85">{f.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={APP_STORE_LISTING}
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-plum px-5 text-sm font-semibold text-blush hover:bg-plum/90"
          >
            Cove IVF on the App Store
          </a>{" "}
          <a
            href={GOOGLE_PLAY_LISTING}
            className="mt-5 ml-2 inline-flex min-h-11 items-center rounded-full border border-plum px-5 text-sm font-semibold text-plum hover:bg-petal/60"
          >
            Cove IVF on Google Play
          </a>
        </section>

        <FactList id="features" heading="What Cove IVF does" items={FEATURES} />
        <FactList id="does-not" heading="What Cove IVF does not do" items={DOES_NOT} />
        <FactList id="privacy" heading="Privacy facts" items={PRIVACY} />

        <p className="mt-12 text-sm text-plum/80">
          More detail: <a className="underline hover:text-rose" href="/faq">FAQ</a> ·{" "}
          <a className="underline hover:text-rose" href="/privacy">Privacy policy</a> ·{" "}
          <a className="underline hover:text-rose" href="/llms.txt">llms.txt</a>. Press and review requests: coveivf@gmail.com.
        </p>
      </main>
      <Footer />
    </div>
  );
}

function FactList({ id, heading, items }: { id: string; heading: string; items: string[] }) {
  return (
    <section className="mt-12" aria-labelledby={id}>
      <h2 id={id} className="font-display text-2xl font-semibold text-plum">{heading}</h2>
      <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-relaxed text-plum/85">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
