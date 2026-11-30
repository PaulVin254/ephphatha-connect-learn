import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import GodfatherOffer from "@/components/GodfatherOffer";
import FaqSection from "@/components/FaqSection";
import { buildFaqSchema, type FaqItem } from "@/lib/faq-schema";
import JsonLd from "@/components/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircle,
  Calendar,
  Clock,
  Shield,
  ArrowRight,
  FileText,
} from "lucide-react";

const PAGE_URL = "https://ephphathakenya.co.ke/ksl-courses-fees/";
const FREE_KSL_PDF_URL =
  "https://aojlbhvjvoxofdzzjrud.supabase.co/storage/v1/object/public/Learn%20Kenyan%20Sign%20Language%20in%201%20hour/Learn%20Kenyan%20Sign%20Language%20in%201%20hour%20(FREE).pdf";

export const metadata: Metadata = {
  title: "Kenyan Sign Language (KSL) Courses, Fees & Intakes in Kenya",
  description:
    "Transparent KSL course fees in Kenya: Level 1 KES 10,000, Level 2 KES 9,500, Level 3 KES 9,500 per 3-month term, Attachment KES 6,500. January, May & September intakes. Start with 3 FREE classes.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Kenyan Sign Language (KSL) Courses, Fees & Intakes in Kenya",
    description:
      "Full KSL syllabus, fee structure (KES 6,500 – KES 10,000), and January / May / September intake dates for online and Nairobi in-person classes.",
  },
};

const levels = [
  {
    level: "Level 1 — Foundation KSL",
    fee: "KES 10,000",
    duration: "3-Month Term",
    online: "Wednesdays & Fridays, 8:00 – 9:00 PM EAT",
    inPerson: "Sundays, 2:00 – 4:00 PM (Adams Arcade)",
    outcomes: [
      "KSL manual alphabet, numbers, and fingerspelling fluency",
      "Everyday greetings, introductions, family, and time signs",
      "Core KSL sentence structure and facial Non-Manual Markers",
      "Foundations of Kenyan Deaf culture and respectful etiquette",
    ],
  },
  {
    level: "Level 2 — Conversational KSL",
    fee: "KES 9,500",
    duration: "3-Month Term",
    online: "Tuesdays & Saturdays, 8:00 – 9:00 PM EAT",
    inPerson: "Sundays, 2:00 – 4:00 PM (Adams Arcade)",
    outcomes: [
      "Holding natural, flowing conversations with Deaf signers",
      "Receptive skills — understanding native signing speed",
      "Workplace, healthcare, education, and community vocabulary",
      "Descriptive classifiers and expressive KSL storytelling",
    ],
  },
  {
    level: "Level 3 — Advanced KSL",
    fee: "KES 9,500",
    duration: "3-Month Term",
    online: "Mondays & Thursdays, 8:00 – 9:00 PM EAT",
    inPerson: "Sundays, 2:00 – 4:00 PM (Adams Arcade)",
    outcomes: [
      "Complex discourse, abstract concepts, and civic/professional topics",
      "Refining speed, clarity, and natural cultural expression",
      "Foundational sign language interpretation readiness",
      "Preparation for real-world Deaf community attachment",
    ],
  },
  {
    level: "Community Attachment",
    fee: "KES 6,500",
    duration: "Practical Immersion",
    online: "Guided Mentorship & Community Projects",
    inPerson: "Woodley Deaf Community Immersion, Nairobi",
    outcomes: [
      "Supervised real-world interaction with native Deaf signers",
      "Hands-on practice bridging classroom KSL to live settings",
      "Direct mentorship from experienced KSL interpreters",
      "Lifelong network inside the Woodley Deaf Community",
    ],
  },
];

const FEES_FAQS: FaqItem[] = [
  {
    question: "Are there any hidden registration charges before trying a class?",
    answer:
      "None at all. Your first 3 classes are 100% free with zero upfront commitment. You only pay tuition once you decide to enroll for the full 3-month term.",
  },
  {
    question: "Why are online and in-person KSL fees identical?",
    answer:
      "Both modes provide live instruction from the same native Deaf educators, the same structured 3-month syllabus, and the same access to our Student Portal and community.",
  },
  {
    question: "When is the next KSL intake at Ephphatha?",
    answer:
      "We run three annual intakes — January, May, and September. Registration is currently open for our upcoming January Intake, and you can start your 3 free trial classes right away.",
  },
  {
    question: "What does the 90-Day Fluency Guarantee cover?",
    answer:
      "Attend your Level 1 classes and participate in practice sessions — if you cannot introduce yourself and hold basic KSL conversations within 90 days, we refund your tuition.",
  },
];

const feesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      name: "Kenyan Sign Language (KSL) Full Program — Levels 1, 2, 3 & Attachment",
      description:
        "Complete 3-level Kenyan Sign Language curriculum plus Deaf community attachment. Tuition from KES 6,500 to KES 10,000 per term, starting with 3 FREE classes.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Ephphatha Sign Language School",
        url: "https://ephphathakenya.co.ke/",
      },
      offers: [
        {
          "@type": "Offer",
          name: "Level 1 — Foundation KSL",
          price: "10000",
          priceCurrency: "KES",
        },
        {
          "@type": "Offer",
          name: "Level 2 — Conversational KSL",
          price: "9500",
          priceCurrency: "KES",
        },
        {
          "@type": "Offer",
          name: "Level 3 — Advanced KSL",
          price: "9500",
          priceCurrency: "KES",
        },
        {
          "@type": "Offer",
          name: "Community Attachment",
          price: "6500",
          priceCurrency: "KES",
        },
      ],
    },
    {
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
          name: "KSL Courses & Fees",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function KslCoursesFeesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={feesSchema} />
      <JsonLd data={buildFaqSchema(FEES_FAQS)} />
      <SiteHeader />

      <main className="flex-1 pt-28">
        {/* Hero */}
        <section className="py-14 md:py-20 bg-gradient-to-b from-green-50/50 to-background">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <Badge className="mb-4 px-4 py-1.5 bg-green-100 text-green-800 border-green-200">
              Transparent Tuition • Same Fees Online & In-Person
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Kenyan Sign Language (KSL){" "}
              <span className="bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">
                Courses, Fees & Intakes
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Clear, affordable tuition across Level 1, Level 2, Level 3, and
              Community Attachment. Three annual intakes (
              <strong className="text-foreground">
                January, May &amp; September
              </strong>
              ), and every new student tries{" "}
              <strong className="text-foreground">3 classes FREE</strong> before
              paying.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8"
              >
                <a href="#free-classes">Start With 3 FREE Classes</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a
                  href={FREE_KSL_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Download Free 1-Hour KSL PDF
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Quick Comparison Table */}
        <section className="py-12 bg-background">
          <div className="max-w-5xl mx-auto px-6">
            <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="p-4 font-semibold">Course Level</th>
                    <th className="p-4 font-semibold">Duration</th>
                    <th className="p-4 font-semibold">Online (8–9 PM EAT)</th>
                    <th className="p-4 font-semibold">Nairobi Sunday</th>
                    <th className="p-4 font-semibold text-right">Fee (KES)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  <tr>
                    <td className="p-4 font-semibold text-foreground">
                      Level 1 (Foundation)
                    </td>
                    <td className="p-4 text-muted-foreground">3 Months</td>
                    <td className="p-4 text-muted-foreground">Wed &amp; Fri</td>
                    <td className="p-4 text-muted-foreground">2:00 – 4:00 PM</td>
                    <td className="p-4 font-bold text-green-700 text-right">
                      KES 10,000
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-foreground">
                      Level 2 (Conversational)
                    </td>
                    <td className="p-4 text-muted-foreground">3 Months</td>
                    <td className="p-4 text-muted-foreground">Tue &amp; Sat</td>
                    <td className="p-4 text-muted-foreground">2:00 – 4:00 PM</td>
                    <td className="p-4 font-bold text-green-700 text-right">
                      KES 9,500
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-foreground">
                      Level 3 (Advanced)
                    </td>
                    <td className="p-4 text-muted-foreground">3 Months</td>
                    <td className="p-4 text-muted-foreground">Mon &amp; Thu</td>
                    <td className="p-4 text-muted-foreground">2:00 – 4:00 PM</td>
                    <td className="p-4 font-bold text-green-700 text-right">
                      KES 9,500
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-foreground">
                      Community Attachment
                    </td>
                    <td className="p-4 text-muted-foreground">Practical</td>
                    <td className="p-4 text-muted-foreground">
                      Guided Immersion
                    </td>
                    <td className="p-4 text-muted-foreground">
                      Woodley Community
                    </td>
                    <td className="p-4 font-bold text-green-700 text-right">
                      KES 6,500
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Detailed Level Cards */}
        <section className="py-12 bg-muted/30">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-10">
              What You Will Master at Every Level
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {levels.map((item) => (
                <Card key={item.level} className="border-2">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <CardTitle className="text-xl">{item.level}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {item.duration}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-700">
                          {item.fee}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          3 free trials first
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-lg bg-muted/50 p-3 space-y-1.5 text-xs text-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-red-600" />
                        <span>
                          <strong>Online:</strong> {item.online}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-purple-600" />
                        <span>
                          <strong>In-Person:</strong> {item.inPerson}
                        </span>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {item.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm text-muted-foreground"
                        >
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-card border border-border p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <Shield className="h-10 w-10 text-red-600 shrink-0" />
                <div>
                  <h3 className="text-xl font-bold">
                    Backed by Our 90-Day Fluency Guarantee
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Introduce yourself and hold everyday conversations in Kenyan
                    Sign Language within 90 days — or get your tuition back.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 shrink-0">
                <Button asChild variant="outline">
                  <Link href="/online-ksl-classes/">
                    Online Mode <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/nairobi-sign-language-classes/">
                    Nairobi Mode <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <GodfatherOffer compact />

        <FaqSection
          heading="KSL Fees, Payments & Intakes — FAQ"
          subheading="Straight answers on tuition, free trial classes, and our January, May & September cohorts."
          items={FEES_FAQS}
        />
      </main>

      <Footer />
    </div>
  );
}
