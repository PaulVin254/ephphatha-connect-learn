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
  Gift,
  FileText,
  Monitor,
  MapPin,
  Clock,
  Calendar,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const PAGE_URL = "https://ephphathakenya.co.ke/free-ksl-classes/";
const FREE_KSL_PDF_URL =
  "https://aojlbhvjvoxofdzzjrud.supabase.co/storage/v1/object/public/Learn%20Kenyan%20Sign%20Language%20in%201%20hour/Learn%20Kenyan%20Sign%20Language%20in%201%20hour%20(FREE).pdf";

export const metadata: Metadata = {
  title: "3 Free Kenyan Sign Language (KSL) Classes Online & Nairobi",
  description:
    "Start learning Kenyan Sign Language (KSL) for free with 3 live trial classes taught by native Deaf instructors online (8–9 PM EAT) or Sundays in Nairobi. Zero upfront payment + free 1-hour KSL PDF.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "3 Free Kenyan Sign Language (KSL) Classes Online & Nairobi",
    description:
      "Start learning Kenyan Sign Language (KSL) for free with 3 live trial classes taught by native Deaf instructors online (8–9 PM EAT) or Sundays in Nairobi.",
  },
};

const FREE_KSL_FAQS: FaqItem[] = [
  {
    question: "Are the 3 Kenyan Sign Language classes really free with no card?",
    answer:
      "Yes. Your first 3 KSL classes are 100% free with zero upfront payment, M-Pesa deposit, or card required. You experience authentic Deaf-led instruction first and only pay tuition if you choose to enroll.",
  },
  {
    question: "Can I take my 3 free KSL classes online or in person in Nairobi?",
    answer:
      "Both! Attend live online evening sessions (8:00–9:00 PM EAT, Level 1 on Wednesdays & Fridays) from anywhere in Kenya or abroad, or join our Sunday in-person class (2:00–4:00 PM) at Woodley Community Center, Adams Arcade, Ngong Road, Nairobi.",
  },
  {
    question: "What happens after I complete the 3 free trial classes?",
    answer:
      "If you decide to continue into the full 3-month term (intakes in January, May, and September), tuition is KES 10,000 for Level 1 (Foundation), KES 9,500 for Level 2 (Conversational), KES 9,500 for Level 3 (Advanced), and KES 6,500 for Community Attachment.",
  },
  {
    question: "What do I receive immediately when I register?",
    answer:
      "Your seat is reserved right away, you receive confirmation details by email and WhatsApp (+254 717 297 022), and you can download our Free 1-Hour KSL Starter Guide PDF immediately.",
  },
];

const freeClassesOutline = [
  {
    step: "Class 1",
    title: "KSL Alphabet & Greetings",
    description:
      "Master the KSL manual alphabet, introducing yourself smoothly, everyday greetings, and respectful Deaf culture etiquette.",
  },
  {
    step: "Class 2",
    title: "Everyday Signs & KSL Grammar",
    description:
      "Learn practical daily signs, natural KSL sentence order (time-topic-comment), and expressive Non-Manual Markers (facial expressions).",
  },
  {
    step: "Class 3",
    title: "Live Conversational Practice",
    description:
      "Sign live with a native Deaf instructor, get supportive feedback on handshape and rhythm, and map your next step for the January Intake.",
  },
];

const freeCourseSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      name: "3 Free Kenyan Sign Language (KSL) Trial Classes",
      description:
        "Free 3-class Kenyan Sign Language starter experience led by native Deaf instructors, available live online (8:00–9:00 PM EAT) or Sundays in Nairobi (2:00–4:00 PM).",
      isAccessibleForFree: true,
      provider: {
        "@type": "EducationalOrganization",
        name: "Ephphatha Sign Language School",
        url: "https://ephphathakenya.co.ke/",
      },
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "online",
          name: "Free Online KSL Trial Cohort (8:00–9:00 PM EAT)",
        },
        {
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
          name: "Free Sunday Nairobi KSL Trial Cohort (2:00–4:00 PM)",
        },
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "KES",
        category: "Free Trial",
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
          name: "Free KSL Classes",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function FreeKslClassesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={freeCourseSchema} />
      <JsonLd data={buildFaqSchema(FREE_KSL_FAQS)} />
      <SiteHeader />

      <main className="flex-1 pt-28">
        {/* Hero */}
        <section className="py-14 md:py-20 bg-gradient-to-b from-red-50/70 to-background">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <Badge className="mb-4 px-4 py-1.5 bg-red-100 text-red-700 border-red-200">
              <Gift className="h-4 w-4 mr-2" />
              3 FREE Live Trial Classes • No Payment Required
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Start Learning Kenyan Sign Language Free —{" "}
              <span className="bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">
                3 Live Classes With Deaf Instructors
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Experience authentic Kenyan Sign Language (KSL) before spending a
              single shilling. Attend{" "}
              <strong className="text-foreground">
                3 full interactive classes for free
              </strong>{" "}
              — live online in the evening (8:00–9:00 PM EAT) or every Sunday
              in Nairobi — plus grab our Free 1-Hour KSL Starter Guide PDF.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8"
              >
                <a href="#free-classes">Reserve Your 3 Free Classes</a>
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

        {/* What You Learn in Your 3 Free Classes */}
        <section className="py-16 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3">
                What You Will Learn in Your 3 Free KSL Classes
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Not a sales pitch — three structured, hands-on sessions where
                you start signing real Kenyan Sign Language from day one.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {freeClassesOutline.map((item) => (
                <Card
                  key={item.step}
                  className="border-2 border-red-100 hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6 space-y-3">
                    <Badge className="bg-red-50 text-red-700 border-red-200">
                      <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                      {item.step}
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Two Flexible Free Attendance Options */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-10">
              Choose How You Want to Take Your 3 Free Classes
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2 border-red-100">
                <CardContent className="p-7 space-y-4">
                  <div className="flex items-center gap-2.5 text-red-700 font-bold text-xl">
                    <Monitor className="h-6 w-6" />
                    Live Online (Evening Cohort)
                  </div>
                  <div className="space-y-2 text-sm text-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-red-600" />
                      <span>8:00 PM – 9:00 PM EAT (Wed &amp; Fri for Level 1)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Join from anywhere in Kenya or abroad</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Two-way interactive video classes where your Deaf instructor
                    coaches your handshapes and facial expressions live.
                  </p>
                  <Link
                    href="/online-ksl-classes/"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700"
                  >
                    See full online timetable <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-100">
                <CardContent className="p-7 space-y-4">
                  <div className="flex items-center gap-2.5 text-purple-800 font-bold text-xl">
                    <MapPin className="h-6 w-6" />
                    Sunday In-Person (Nairobi)
                  </div>
                  <div className="space-y-2 text-sm text-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-purple-600" />
                      <span>Every Sunday, 2:00 PM – 4:00 PM EAT</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Woodley Community Center, Adams Arcade</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Practice face-to-face in the heart of Nairobi&apos;s Woodley
                    Deaf Community — welcoming complete beginners through Level 3.
                  </p>
                  <Link
                    href="/nairobi-sign-language-classes/"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-700 hover:text-purple-800"
                  >
                    See Nairobi campus &amp; map{" "}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Free 1-Hour KSL Starter Guide PDF Strip */}
            <div className="mt-10 rounded-2xl bg-card border border-border p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <FileText className="h-10 w-10 text-red-600 shrink-0" />
                <div>
                  <h3 className="text-xl font-bold">
                    Free 1-Hour Kenyan Sign Language Starter Guide (PDF)
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Want to start practicing today before your first live class?
                    Download our free starter PDF and pair it with your 3 free
                    sessions.
                  </p>
                </div>
              </div>
              <Button asChild size="lg" variant="outline" className="shrink-0">
                <a
                  href={FREE_KSL_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download PDF Free
                  <ArrowRight className="h-4 w-4 ml-2" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <GodfatherOffer compact />

        <FaqSection
          heading="Free Kenyan Sign Language Classes — FAQ"
          subheading="Quick answers on how your 3 free live classes, online vs Nairobi options, and term fees work."
          items={FREE_KSL_FAQS}
        />
      </main>

      <Footer />
    </div>
  );
}
