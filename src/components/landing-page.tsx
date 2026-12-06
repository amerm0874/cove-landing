import coveLogo from "@/assets/cove-logo.webp";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";
import {
  LANDING_LAST_REVIEWED,
  ALL_LANDING_PAGES,
  COMPARISON_PAGES,
  MISSED_INJECTION_POST,
  landingPage,
  type LandingPage,
} from "@/lib/landing-pages";
import { absoluteUrl, breadcrumbSchema, canonical, pageMeta } from "@/lib/seo";

const ORGANIZATION_ID = "https://www.coveivf.life/#organization";
const APP_ID = "https://www.coveivf.life/#app";

const REVIEWED_LABEL = new Date(`${LANDING_LAST_REVIEWED}T12:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** `head()` for a landing route: meta, canonical, and the en-GB/en language tag. */
export function landingHead(path: string) {
  const page = landingPage(path);
  return {
    meta: pageMeta({ title: page.title, description: page.description, path }),
    links: [canonical(path)],
  };
}

function schemaFor(page: LandingPage) {
  const url = absoluteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: page.lang ?? "en",
        lastReviewed: LANDING_LAST_REVIEWED,
        dateModified: LANDING_LAST_REVIEWED,
        author: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": APP_ID },
        citation: page.sources.map((s) => s.url),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      breadcrumbSchema([{ name: "Cove IVF", path: "/" }, { name: page.name }]),
    ],
  };
}

const linkClass = "inline-flex min-h-11 items-center underline underline-offset-4";

export function LandingPageView({ path }: { path: string }) {
  const page = landingPage(path);
  // Comparison pages link to each other; feature pages link to features + the best-apps list.
  const isComparison = COMPARISON_PAGES.some((p) => p.path === path);
  const related = ALL_LANDING_PAGES.filter(
    (p) => p.path !== path && (isComparison || !COMPARISON_PAGES.includes(p) || p.path === "/best-ivf-apps"),
  );

  return (
    <div lang={page.lang ?? "en"} className="min-h-screen bg-blush text-plum selection:bg-petal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(page)) }} />
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a href="/" aria-label="Cove home" className="flex min-h-11 items-center gap-2 font-display text-2xl font-semibold">
            <img src={coveLogo} alt="" width="32" height="26" />
            Cove
          </a>
          <a
            href={APP_STORE_URL}
            data-store-placement={`${page.placement}_header`}
            className="inline-flex min-h-11 items-center rounded-full border border-plum/40 px-4 text-sm font-semibold hover:bg-petal"
          >
            Get the app
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 pb-12 pt-9 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="text-sm text-plum-soft">
          <a href="/" className="underline underline-offset-4">Cove IVF</a> <span aria-hidden>›</span> {page.name}
        </nav>
        <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">{page.h1}</h1>
        <p className="mt-4 text-sm text-plum-soft">
          By the Cove IVF team · Last reviewed {REVIEWED_LABEL} · Not medical advice
        </p>

        {page.disclosure && (
          <p className="mt-6 rounded-xl border border-line bg-petal/60 p-4 text-sm leading-relaxed">
            <strong>Disclosure:</strong> {page.disclosure}
          </p>
        )}

        <section aria-label="Short answer" className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-7">
          <p className="text-lg leading-relaxed">{page.answer}</p>
        </section>

        <p className="mt-8 text-lg leading-relaxed text-plum-soft">{page.intro}</p>

        {page.table && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
            <table className="w-full table-fixed border-collapse text-left text-xs sm:text-sm">
              <caption className="sr-only">{page.table.caption}</caption>
              <thead>
                <tr>
                  {page.table.headers.map((h) => (
                    <th key={h} scope="col" className="border-b border-line bg-petal/60 p-2 font-semibold break-words sm:p-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.table.rows.map((row) => (
                  <tr key={row[0]} className="align-top">
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="border-b border-line p-2 font-semibold break-words sm:p-3">{cell}</th>
                      ) : (
                        <td key={i} className="border-b border-line p-2 leading-relaxed break-words sm:p-3">{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {page.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-display text-3xl">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="mt-4 leading-relaxed">{p}</p>
            ))}
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 ps-6 leading-relaxed">
                {section.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </section>
        ))}

        {page.download && (
          <section className="mt-10 rounded-2xl border border-line bg-petal p-5 sm:p-7">
            <h2 className="font-display text-2xl">Free printable</h2>
            <a href={page.download.href} download className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              {page.download.label}
            </a>
            <p className="mt-1 text-sm text-plum-soft">{page.download.note}</p>
          </section>
        )}

        <section
          data-store-placement={page.placement}
          className="my-10 flex flex-col gap-5 border-y border-line py-9 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="max-w-sm">
            <h2 className="font-display text-2xl">{page.ctaHeading}</h2>
            <p className="mt-2 leading-relaxed text-plum-soft">{page.ctaBody}</p>
            <p className="mt-2 text-sm text-plum-soft">Free to download. Subscriptions available in the app.</p>
          </div>
          <a
            href={APP_STORE_URL}
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-rose-deep px-6 py-3 font-semibold text-white hover:bg-plum focus-visible:outline-2 focus-visible:outline-plum focus-visible:outline-offset-4"
          >
            Download for iPhone
          </a>
          <a
            href={GOOGLE_PLAY_URL}
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-plum/40 px-6 py-3 font-semibold hover:bg-petal focus-visible:outline-2 focus-visible:outline-plum focus-visible:outline-offset-4"
          >
            Get it on Google Play
          </a>
        </section>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-3xl">Questions</h2>
          <div className="mt-4">
            {page.faqs.map(({ question, answer }) => (
              <details key={question} className="border-b border-line py-1">
                <summary className="cursor-pointer py-4 pe-3 font-semibold">{question}</summary>
                <p className="pb-5 leading-relaxed text-plum-soft">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl">Sources</h2>
          <ul className="mt-3 list-disc space-y-1 ps-6">
            {page.sources.map((s) => (
              <li key={s.url}>
                <a className="underline underline-offset-4" href={s.url} rel="noopener">{s.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-plum-soft">
            Cove IVF is an organisational tool, not a medical device. It does not provide medical advice, diagnosis or
            treatment. Always follow your clinic's instructions. Source links are for general information and don't imply
            endorsement of Cove.
          </p>
        </section>

        <nav aria-label="Related" className="mt-10">
          <h2 className="font-display text-2xl">Related</h2>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            <a className={linkClass} href={MISSED_INJECTION_POST}>What to do if you miss an IVF injection</a>
            <a className={linkClass} href="/days-past-embryo-transfer-calculator">Days past transfer calculator</a>
            <a className={linkClass} href="/ivf-medication-cost-calculator">IVF medication cost calculator</a>
            {related.map((p) => (
              <a key={p.path} className={linkClass} href={p.path}>{p.name}</a>
            ))}
          </div>
        </nav>
      </main>

      <footer className="border-t border-line px-5 py-6">
        <div className="mx-auto flex max-w-5xl flex-wrap gap-6 text-sm">
          <a href="/" className="inline-flex min-h-11 items-center">Cove IVF Tracker</a>
          <a href="/features" className="inline-flex min-h-11 items-center">Features</a>
          <a href="/privacy" className="inline-flex min-h-11 items-center">Privacy</a>
          <a href="/support" className="inline-flex min-h-11 items-center">Support</a>
        </div>
      </footer>
    </div>
  );
}
