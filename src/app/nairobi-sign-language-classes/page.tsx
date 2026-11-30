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
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Clock,
  Calendar,
  Users,
  Heart,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

const PAGE_URL = "https://ephphathakenya.co.ke/nairobi-sign-language-classes/";
const MAPS_URL = "https://maps.app.goo.gl/uLfxVu2AFN4teX736";

export const metadata: Metadata = {
  title: "Sign Language Classes in Nairobi — Adams Arcade, Ngong Road",
  description:
    "Join Sunday in-person Kenyan Sign Language (KSL) classes in Nairobi at Woodley Community Center, Adams Arcade (2:00–4:00 PM). Taught by native Deaf instructors. Start with 3 FREE classes.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Sign Language Classes in Nairobi — Adams Arcade, Ngong Road",
    description:
      "In-person Kenyan Sign Language classes every Sunday (2:00–4:00 PM) at Woodley Community Center, Adams Arcade, Nairobi. Try 3 classes FREE.",
  },
};

const NAIROBI_FAQS: FaqItem[] = [
  {
    question: "Where exactly in Nairobi are Ephphatha's in-person classes held?",
    answer:
      "Our physical classes are held at Woodley Community Center, Adams Arcade, along Ngong Road in Nairobi — right in the heart of the Woodley Deaf Community and easily reachable by matatu or private vehicle.",
  },
  {
    question: "What day and time are the Nairobi physical KSL classes?",
    answer:
      "In-person classes meet every Sunday from 2:00 PM to 4:00 PM. All levels (Level 1 Foundation, Level 2 Conversational, Level 3 Advanced, and Community Attachment) are accommodated.",
  },
  {
    question: "Are Nairobi in-person classes more expensive than online classes?",
    answer:
      "No — tuition fees are the exact same across both modes: Level 1 is KES 10,000, Level 2 is KES 9,500, Level 3 is KES 9,500 per 3-month term, and Community Attachment is KES 6,500. You also start with 3 FREE trial classes first.",
  },
  {
    question: "Can I switch between Sunday Nairobi classes and evening online classes?",
    answer:
      "Yes! Because the curriculum and term calendar (January, May, and September intakes) stay aligned across both modes, students traveling or facing busy weeks can coordinate with Paul to stay on track.",
  },
];

const nairobiSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      name: "Nairobi In-Person Kenyan Sign Language (KSL) Classes",
      description:
        "Sunday in-person Kenyan Sign Language classes (2:00–4:00 PM) at Woodley Community Center, Adams Arcade, Ngong Road, Nairobi taught by native Deaf instructors.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Ephphatha Sign Language School",
        url: "https://ephphathakenya.co.ke/",
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "onsite",
        location: {
          "@type": "Place",
          name: "Woodley Community Center, Adams Arcade",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Adams Arcade, Ngong Road",
            addressLocality: "Nairobi",
            addressCountry: "KE",
          },
        },
        name: "Sunday Afternoon Nairobi Cohort (2:00 PM – 4:00 PM)",
      },
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "0",
        highPrice: "10000",
        priceCurrency: "KES",
        offerCount: "4",
      },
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
          name: "Nairobi Sign Language Classes",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function NairobiSignLanguageClassesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={nairobiSchema} />
      <JsonLd data={buildFaqSchema(NAIROBI_FAQS)} />
      <SiteHeader />

      <main className="flex-1 pt-28">
        {/* Hero */}
        <section className="py-14 md:py-20 bg-gradient-to-b from-purple-50/60 to-background">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <Badge className="mb-4 px-4 py-1.5 bg-purple-100 text-purple-800 border-purple-200">
              <MapPin className="h-4 w-4 mr-2" />
              Adams Arcade, Ngong Road • Nairobi, Kenya
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              In-Person Kenyan Sign Language Classes{" "}
              <span className="bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">
                in Nairobi Every Sunday
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Immerse yourself face-to-face with native Deaf instructors at{" "}
              <strong className="text-foreground">
                Woodley Community Center, Adams Arcade (Ngong Road)
              </strong>
              . Every Sunday from 2:00 PM to 4:00 PM — welcoming complete
              beginners through Level 3 and Community Attachment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8"
              >
                <a href="#free-classes">Reserve 3 FREE Sunday Classes</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Campus & Schedule Highlights */}
        <section className="py-16 bg-background">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">
                Why Learn in Person at Woodley Deaf Community?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Real sign language fluency happens when you sign face-to-face
                with native Deaf signers — reading 3D handspace, subtle facial
                grammar, and real conversational pacing. Our Adams Arcade campus
                connects you directly into Nairobi's welcoming Woodley Deaf
                Community.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="border-purple-100 bg-purple-50/40">
                  <CardContent className="p-5 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-purple-800">
                      <Calendar className="h-5 w-5" />
                      Every Sunday
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Clock className="h-4 w-4 text-purple-600" />
                      2:00 PM – 4:00 PM EAT
                    </div>
                    <p className="text-xs text-muted-foreground">
                      All levels welcome (Levels 1–3 & Attachment)
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-red-100 bg-red-50/40">
                  <CardContent className="p-5 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-red-700">
                      <MapPin className="h-5 w-5" />
                      Adams Arcade, Nairobi
                    </div>
                    <p className="text-sm text-foreground">
                      Woodley Community Center, Ngong Road
                    </p>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 underline"
                    >
                      Get Directions
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-sm text-foreground">
                    <strong>Small interactive groups:</strong> Direct personal
                    coaching from native Deaf instructors.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-sm text-foreground">
                    <strong>Community Attachment (KES 6,500):</strong> Real
                    Deaf-led community immersion after completing your core
                    levels.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/online-ksl-classes/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  Prefer weekday evenings? View Online KSL Classes (8–9 PM EAT)
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              <img
                src="/class-ongoing.JPG"
                alt="In-person Kenyan Sign Language class in session at Adams Arcade, Nairobi"
                className="rounded-2xl shadow-xl w-full object-cover aspect-[16/10]"
              />
              <img
                src="/ephphatha-community.JPG"
                alt="Ephphatha Sign Language School students and Woodley Deaf Community in Nairobi"
                className="rounded-2xl shadow-lg w-full object-cover aspect-[16/10]"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Embedded Registration Form pre-selected to Sunday In-Person */}
        <GodfatherOffer defaultClassPreference="sunday" compact />

        <FaqSection
          heading="Nairobi Sign Language Classes — FAQ"
          subheading="Location, Sunday timetable, and what to expect on your first visit to Adams Arcade."
          items={NAIROBI_FAQS}
        />
      </main>

      <Footer />
    </div>
  );
}
