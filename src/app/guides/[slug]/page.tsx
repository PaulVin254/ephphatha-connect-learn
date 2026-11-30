import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { KSL_GUIDES, getGuideBySlug } from "@/data/kslGuides";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle, Clock } from "lucide-react";

const SITE_URL = "https://ephphathakenya.co.ke";

export function generateStaticParams() {
  return KSL_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found" };
  }
  const url = `${SITE_URL}/guides/${guide.slug}/`;
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: guide.metaTitle,
      description: guide.description,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      images: [
        {
          url: `${SITE_URL}${guide.heroImage}`,
          alt: guide.heroAlt,
        },
      ],
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/guides/${guide.slug}/`;
  const otherGuides = KSL_GUIDES.filter((g) => g.slug !== guide.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        image: `${SITE_URL}${guide.heroImage}`,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        author: {
          "@type": "Organization",
          name: "Ephphatha Sign Language School",
          url: `${SITE_URL}/`,
        },
        publisher: {
          "@type": "Organization",
          name: "Ephphatha Sign Language School",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/ephphatha-logo.svg`,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "KSL Guides",
            item: `${SITE_URL}/guides/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={articleSchema} />
      <SiteHeader />

      <main className="flex-1 pt-28 pb-20">
        <article className="max-w-3xl mx-auto px-6">
          <Link
            href="/guides/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            All KSL Guides
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <Badge variant="outline">{guide.category}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-6">
            {guide.title}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            {guide.intro}
          </p>

          <img
            src={guide.heroImage}
            alt={guide.heroAlt}
            className="w-full rounded-2xl shadow-md mb-10 aspect-[16/9] object-cover"
          />

          <div className="space-y-10">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-base text-muted-foreground leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pl-1 pt-1">
                    {section.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-base text-muted-foreground leading-relaxed"
                      >
                        <CheckCircle className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="mt-12 rounded-2xl bg-muted/50 border border-border p-6 md:p-8">
            <h2 className="text-xl font-bold mb-4">Key Takeaways</h2>
            <ul className="space-y-2.5">
              {guide.keyTakeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex items-start gap-2.5 text-sm md:text-base text-foreground"
                >
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Box */}
          <div className="mt-12 rounded-2xl bg-red-50/70 border border-red-200 p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">
              Ready to Experience Authentic KSL Yourself?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Start with 3 FREE trial classes taught by native Deaf instructors
              — live online (8:00–9:00 PM EAT) or every Sunday at Adams Arcade,
              Nairobi.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Link href="/#free-classes">Claim Your 3 FREE Classes</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/ksl-courses-fees/">View Courses &amp; Fees</Link>
              </Button>
            </div>
          </div>

          {/* Related Guides */}
          <div className="mt-16 pt-10 border-t border-border">
            <h2 className="text-xl font-bold mb-6">More KSL Guides</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {otherGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/guides/${rel.slug}/`}
                  className="group block rounded-xl border border-border p-5 hover:border-red-300 hover:shadow-md transition-all"
                >
                  <div className="text-xs text-muted-foreground mb-2">
                    {rel.category} • {rel.readTime}
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-red-600 transition-colors mb-2">
                    {rel.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600">
                    Read Guide <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
