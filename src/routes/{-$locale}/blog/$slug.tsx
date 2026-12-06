import { createFileRoute, notFound } from "@tanstack/react-router";
import { BackgroundBlobs, Footer, Header } from "@/components/site-chrome";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getPublishedPostBySlug, getPublishedPosts, MIN_INDEXABLE_WORDS, type PostDetail } from "@/lib/blog";
import { articleTool, blogDiscoveryCopy, relatedPosts } from "@/lib/blog-discovery";
import {
  absoluteUrl,
  breadcrumbSchema,
  canonicalLink,
  LOGO_URL,
  NOT_FOUND_META,
  OG_IMAGE_URL,
  pageMeta,
  SITE_URL,
} from "@/lib/seo";
import { useLocale, useT } from "@/i18n";
import { DEFAULT_LOCALE, localizedPath, LOCALE_HTML_LANG, type Locale } from "@/i18n/config";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";

/** A post's own `og_image_url` wins; otherwise the site-wide preview. */
const DEFAULT_OG_IMAGE: string = OG_IMAGE_URL;

export const Route = createFileRoute("/{-$locale}/blog/$slug")({
  loader: async ({ params }) => {
    const [post, published] = await Promise.all([
      getPublishedPostBySlug({ data: params.slug }),
      getPublishedPosts(),
    ]);
    if (!post) {
      throw notFound();
    }
    return { ...post, related: relatedPosts(post.slug, published) };
  },
  head: ({ loaderData }) => {
    // Unknown slug — the loader threw notFound(); keep it out of the index.
    if (!loaderData) {
      return { meta: NOT_FOUND_META };
    }
    const basePath = `/blog/${loaderData.slug}`;
    // Post BODIES come from the DB and are not translated, so a post has one
    // canonical English URL and no hreflang alternates — only the chrome differs.
    const meta = pageMeta({
      title: `${loaderData.title} — Cove IVF`,
      description: loaderData.description,
      path: basePath,
      locale: DEFAULT_LOCALE,
      type: "article",
      image: loaderData.og_image_url ?? DEFAULT_OG_IMAGE,
    });
    // Thin health content stays out of the index (links still followed).
    if (loaderData.wordCount < MIN_INDEXABLE_WORDS) {
      meta.push({ name: "robots", content: "noindex, follow" });
    }
    return {
      meta,
      links: [canonicalLink(basePath, DEFAULT_LOCALE)],
    };
  },
  component: BlogPost,
});

/**
 * BlogPosting rather than the generic Article: it is the narrower type and the
 * one Google's article guidance keys off. `publisher.logo` is required for
 * article rich results, `headline` is capped at 110 characters because Google
 * ignores the field past that length.
 */
function articleSchema(post: PostDetail) {
  const image = post.og_image_url ?? DEFAULT_OG_IMAGE;
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title.slice(0, 110),
    description: post.description,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    ...(image ? { image: [image] } : {}),
    inLanguage: "en",
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Cove IVF", url: `${SITE_URL}/` },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Cove IVF",
      logo: { "@type": "ImageObject", url: LOGO_URL, width: 636, height: 517 },
    },
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url, lastReviewed: post.updated_at },
  };
}

function formatDate(iso: string, locale: Locale): string {
  return new Date(iso).toLocaleDateString(LOCALE_HTML_LANG[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function BlogPost() {
  const post = Route.useLoaderData();
  const locale = useLocale();
  const t = useT();
  const localeParam = locale === DEFAULT_LOCALE ? undefined : locale;
  const discovery = blogDiscoveryCopy[locale];
  const tool = articleTool(post.slug);

  // Crumb URLs follow the ACTIVE locale so the JSON-LD trail matches the links
  // on the page, even though the post body itself is English-only.
  const crumbs = [
    { label: t.nav.home, path: localizedPath("/", locale), to: "/{-$locale}" as const },
    { label: t.nav.blog, path: localizedPath("/blog", locale), to: "/{-$locale}/blog" as const },
    { label: post.title },
  ];

  return (
    <div className="relative min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(post)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema(crumbs.map(({ label, path }) => ({ name: label, path }))),
          ),
        }}
      />
      <BackgroundBlobs />
      <Header />
      <main className="relative z-10 mx-auto max-w-3xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20">
        <Breadcrumbs
          label={t.nav.breadcrumb}
          items={crumbs.map(({ label, to }) => ({
            label,
            to,
            params: to ? { locale: localeParam } : undefined,
          }))}
        />
        <p lang="en" dir="ltr" className="mt-4 font-mono-tnum text-[11px] uppercase tracking-widest text-muted">
          By the Cove IVF team · Published {formatDate(post.published_at, locale)} · Last reviewed{" "}
          {formatDate(post.updated_at, locale)} · Not medical advice
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-plum sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-plum/80">{post.description}</p>

        <article
          lang="en"
          dir="ltr"
          className="blog-body mt-12"
          dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
        />
        <aside lang="en" dir="ltr" className="mt-10 rounded-2xl border border-line bg-white/60 p-6">
          <h2 className="font-display text-xl font-semibold text-plum">Your clinic comes first</h2>
          <p className="mt-3 text-plum/80">
            This article is general information written by the Cove IVF team. It is not medical advice and has not been
            reviewed by a doctor. If a dose was missed, late or unclear, or something feels wrong, contact your clinic.
            Their instructions always come first.
          </p>
          <p className="mt-4 text-sm font-semibold text-plum">Trusted sources for IVF information</p>
          <ul className="mt-2 list-disc space-y-1 ps-5 text-sm text-plum/80">
            <li><a className="underline underline-offset-4" href="https://www.nhs.uk/conditions/ivf/" rel="noopener">NHS: IVF</a></li>
            <li><a className="underline underline-offset-4" href="https://www.hfea.gov.uk/treatments/explore-all-treatments/in-vitro-fertilisation-ivf/" rel="noopener">HFEA: In vitro fertilisation</a></li>
            <li><a className="underline underline-offset-4" href="https://www.reproductivefacts.org/" rel="noopener">ReproductiveFacts.org (ASRM)</a></li>
          </ul>
        </aside>
        {tool && (
          <aside
            lang="en"
            dir="ltr"
            className="mt-10 rounded-2xl border border-line bg-petal/40 p-6"
          >
            <h2 className="font-display text-2xl font-semibold text-plum">
              <a href={tool.href} className="underline underline-offset-4 hover:text-rose">
                {tool.label}
              </a>
            </h2>
            <p className="mt-3 text-plum/80">{tool.detail}</p>
          </aside>
        )}
        {post.related.length > 0 && (
          <nav aria-label={discovery.related} className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-plum">{discovery.related}</h2>
            <ul lang="en" dir="ltr" className="mt-4 space-y-3">
              {post.related.map((related) => (
                <li key={related.slug}>
                  <a
                    href={`/blog/${related.slug}`}
                    className="text-plum underline underline-offset-4 hover:text-rose"
                  >
                    {related.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <p className="mt-8">
          <a
            href={localizedPath("/features", locale)}
            className="text-plum underline underline-offset-4 hover:text-rose"
          >
            {discovery.features}
          </a>
        </p>
        <aside className="mt-12 rounded-2xl border border-line bg-petal/40 p-6">
          <h2 className="font-display text-2xl font-semibold text-plum">
            {t.home.downloadCta.heading}
          </h2>
          <div className="mt-5 flex flex-wrap gap-4">
            <a
              data-store-placement="article_end"
              href={APP_STORE_URL}
              className="rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white hover:bg-rose-deep"
            >
              {t.common.downloadOnAppStore}
            </a>
            <a
              data-store-placement="article_end"
              href={GOOGLE_PLAY_URL}
              className="rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white hover:bg-plum-soft"
            >
              {t.common.googlePlayAlt}
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">{t.faqPage.items[4].a}</p>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
