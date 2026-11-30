import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { KSL_GUIDES } from "@/data/kslGuides";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, Clock, FileText } from "lucide-react";

const PAGE_URL = "https://ephphathakenya.co.ke/guides/";
const FREE_KSL_PDF_URL =
  "https://aojlbhvjvoxofdzzjrud.supabase.co/storage/v1/object/public/Learn%20Kenyan%20Sign%20Language%20in%201%20hour/Learn%20Kenyan%20Sign%20Language%20in%201%20hour%20(FREE).pdf";

export const metadata: Metadata = {
  title: "Kenyan Sign Language (KSL) Guides & Resources",
  description:
    "Practical guides to learning Kenyan Sign Language (KSL): beginner fundamentals, KSL course fees and intakes in Kenya, and how to become a KSL interpreter.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Kenyan Sign Language (KSL) Guides & Resources",
    description:
      "Read practical KSL guides written by Ephphatha Sign Language School — covering KSL basics, tuition fees, intakes, and interpreting careers in Kenya.",
  },
};

const guidesSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://ephphathakenya.co.ke/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "KSL Guides",
      item: PAGE_URL,
    },
  ],
};

export default function GuidesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={guidesSchema} />
      <SiteHeader />

      <main className="flex-1 pt-28 pb-20">
        <section className="py-12 md:py-16 bg-gradient-to-b from-muted/50 to-background">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <Badge className="mb-4 px-4 py-1.5 bg-primary/10 text-primary border-primary/20">
              <BookOpen className="h-4 w-4 mr-2" />
              Kenyan Sign Language Knowledge Base
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
              Kenyan Sign Language (KSL) Guides
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Clear, practical guides to starting KSL, understanding course fees
              and intakes across Kenya, and building a career in KSL
              interpretation.
            </p>
            <Button asChild variant="outline" size="lg">
              <a
                href={FREE_KSL_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText className="h-4 w-4 mr-2" />
                Download Free 1-Hour KSL Starter Guide (PDF)
              </a>
            </Button>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
            {KSL_GUIDES.map((guide) => (
              <Card
                key={guide.slug}
                className="overflow-hidden border-2 hover:shadow-lg transition-shadow flex flex-col"
              >
                <Link href={`/guides/${guide.slug}/`} className="block">
                  <img
                    src={guide.heroImage}
                    alt={guide.heroAlt}
                    className="w-full h-48 object-cover"
                    loading="lazy"
                  />
                </Link>
                <CardContent className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <Badge variant="outline">{guide.category}</Badge>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold mb-3 leading-snug">
                    <Link
                      href={`/guides/${guide.slug}/`}
                      className="hover:text-red-600 transition-colors"
                    >
                      {guide.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                    {guide.description}
                  </p>
                  <Link
                    href={`/guides/${guide.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700"
                  >
                    Read Full Guide
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
