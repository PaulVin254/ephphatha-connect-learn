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
  Calendar,
  Clock,
  Monitor,
  Video,
  CheckCircle,
  Globe,
  ArrowRight,
} from "lucide-react";

const PAGE_URL = "https://ephphathakenya.co.ke/online-ksl-classes/";

export const metadata: Metadata = {
  title: "Online Kenyan Sign Language (KSL) Classes — Try 3 Free Live Sessions",
  description:
    "Learn Kenyan Sign Language (KSL) online with live native Deaf instructors every evening (8:00–9:00 PM EAT). Start with 3 FREE trial classes. Level 1 KES 10,000, Level 2 & 3 KES 9,500.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Online Kenyan Sign Language (KSL) Classes — Try 3 Free Live Sessions",
    description:
      "Interactive live evening KSL classes (8:00–9:00 PM EAT) taught by native Deaf instructors from Kenya. Try 3 classes FREE before paying.",
  },
};

const ONLINE_FAQS: FaqItem[] = [
  {
    question: "Are the online Kenyan Sign Language classes live or pre-recorded?",
    answer:
      "All online KSL classes at Ephphatha are 100% live, two-way video sessions taught in real time by native Deaf instructors. Your teacher watches your signing on camera and corrects handshape, facial expressions, and grammar immediately.",
  },
  {
    question: "What time do online KSL classes run?",
    answer:
      "Evening sessions run from 8:00 PM to 9:00 PM East Africa Time (EAT), designed for working professionals and university students: Level 1 meets Wednesdays & Fridays, Level 2 meets Tuesdays & Saturdays, and Level 3 meets Mondays & Thursdays.",
  },
  {
    question: "Can I try the online sign language course for free before paying?",
    answer:
      "Yes! Every new student gets 3 FREE live trial classes with zero upfront payment. You only pay the term fee (KES 10,000 for Level 1, KES 9,500 for Level 2 or 3) if you decide to enroll for the full 3-month term.",
  },
  {
    question: "What device or internet speed do I need for online KSL?",
    answer:
      "A smartphone, tablet, or laptop with a working front camera and standard 4G or home Wi-Fi connection is all you need. You also get access to our Student Portal at learn.ephphathakenya.co.ke for revision.",
  },
];

const onlineSchedule = [
  {
    level: "Level 1 — Foundation KSL",
    days: "Wednesdays & Fridays",
    time: "8:00 PM – 9:00 PM EAT",
    fee: "KES 10,000",
    summary:
      "Manual alphabet, greetings, numbers, everyday conversation, and Deaf culture basics for complete beginners.",
  },
  {
    level: "Level 2 — Conversational KSL",
    days: "Tuesdays & Saturdays",
    time: "8:00 PM – 9:00 PM EAT",
    fee: "KES 9,500",
    summary:
      "Natural signing speed, receptive fluency, storytelling, workplace and community dialogue.",
  },
  {
    level: "Level 3 — Advanced KSL",
    days: "Mondays & Thursdays",
    time: "8:00 PM – 9:00 PM EAT",
    fee: "KES 9,500",
    summary:
      "Complex expressions, civic/professional topics, and foundational KSL interpretation readiness.",
  },
];

const onlineCourseSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      name: "Online Kenyan Sign Language (KSL) Course",
      description:
        "Live evening online Kenyan Sign Language classes (8:00–9:00 PM EAT) taught by native Deaf instructors. Start with 3 FREE trial classes.",
      provider: {
        "@type": "EducationalOrganization",
        name: "Ephphatha Sign Language School",
        url: "https://ephphathakenya.co.ke/",
      },
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: "PT2H",
          name: "Level 1 Online Evening Cohort (Wed & Fri 8–9 PM EAT)",
        },
        {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: "PT2H",
          name: "Level 2 Online Evening Cohort (Tue & Sat 8–9 PM EAT)",
        },
        {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: "PT2H",
          name: "Level 3 Online Evening Cohort (Mon & Thu 8–9 PM EAT)",
        },
      ],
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
          name: "Online KSL Classes",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function OnlineKslClassesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={onlineCourseSchema} />
      <JsonLd data={buildFaqSchema(ONLINE_FAQS)} />
      <SiteHeader />

      <main className="flex-1 pt-28">
        {/* Hero */}
        <section className="py-14 md:py-20 bg-gradient-to-b from-red-50/60 to-background">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <Badge className="mb-4 px-4 py-1.5 bg-red-100 text-red-700 border-red-200">
              <Monitor className="h-4 w-4 mr-2" />
              Live Evening Online Classes • 8:00 – 9:00 PM EAT
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Learn Kenyan Sign Language Online{" "}
              <span className="bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">
                Live With Native Deaf Instructors
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Join interactive two-way evening KSL classes from anywhere in
              Kenya or the diaspora. No pre-recorded guesswork — get real-time
              camera feedback, small class sizes, and{" "}
              <strong className="text-foreground">
                3 FREE trial classes before you pay a single shilling.
              </strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8"
              >
                <a href="#free-classes">Claim 3 FREE Online Classes</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/free-ksl-classes/">
                  See How Free Classes Work
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/ksl-courses-fees/">
                  Compare All Fees & Levels
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Evening Timetable */}
        <section className="py-16 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3">
                Online KSL Timetable & Term Fees
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Two live 1-hour sessions per week for 3 months. Intakes run in{" "}
                <strong>January (Upcoming)</strong>, May, and September.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {onlineSchedule.map((item) => (
                <Card
                  key={item.level}
                  className="border-2 border-red-100 hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="font-bold text-xl text-red-700">
                      {item.level}
                    </div>
                    <div className="space-y-2 text-sm text-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-red-600" />
                        <span>{item.days}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-red-600" />
                        <span>{item.time}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="pt-3 border-t border-border">
                      <div className="text-2xl font-bold text-red-600">
                        {item.fee}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        per 3-month term • 3 FREE trial classes upfront
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Live Online Beats Pre-Recorded Videos */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-10">
              Why Students Choose Ephphatha Online Over YouTube or Self-Study
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6 space-y-3">
                  <Video className="h-7 w-7 text-red-600" />
                  <h3 className="text-lg font-semibold">
                    Live Two-Way Video Feedback
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Your instructor sees your handshape, palm orientation, and
                    facial expressions live and gently corrects mistakes on the
                    spot.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 space-y-3">
                  <Globe className="h-7 w-7 text-red-600" />
                  <h3 className="text-lg font-semibold">
                    Join From Anywhere in Kenya
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Whether you live in Nairobi, Mombasa, Kisumu, Nakuru,
                    Eldoret, or abroad, our 8:00 PM EAT slot fits cleanly after
                    work or lectures.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 space-y-3">
                  <CheckCircle className="h-7 w-7 text-red-600" />
                  <h3 className="text-lg font-semibold">
                    Student Portal & Practice Community
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Pair your live sessions with revision materials on{" "}
                    <a
                      href="https://learn.ephphathakenya.co.ke/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-600 underline"
                    >
                      learn.ephphathakenya.co.ke
                    </a>{" "}
                    and lifelong Deaf community connection.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Embedded Registration Form pre-selected to Online */}
        <GodfatherOffer defaultClassPreference="online" compact />

        <FaqSection
          heading="Online KSL Classes — Frequently Asked Questions"
          subheading="Answers about evening schedules, live video requirements, and free trial sessions."
          items={ONLINE_FAQS}
        />
      </main>

      <Footer />
    </div>
  );
}
