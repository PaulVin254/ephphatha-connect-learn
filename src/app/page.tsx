import ProblemAgitation from "@/components/ProblemAgitation";
import Solution from "@/components/Solution";
import GodfatherOffer from "@/components/GodfatherOffer";
import Courses from "@/components/Courses";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import { buildFaqSchema, type FaqItem } from "@/lib/faq-schema";
import { HeroSection } from "@/components/ui/hero-section-1";

const HOME_FAQS: FaqItem[] = [
  {
    question: "How do the 3 FREE Kenyan Sign Language trial classes work?",
    answer:
      "Reserve your spot using the registration form above — no payment or card is required. Paul will message you on WhatsApp and email with your joining link for live online classes (8:00–9:00 PM EAT) or directions to our Sunday in-person class at Adams Arcade, Nairobi. You experience 3 full classes first and only pay tuition if you decide to continue.",
  },
  {
    question: "How much are Kenyan Sign Language (KSL) course fees at Ephphatha?",
    answer:
      "Tuition fees are identical for both online and in-person students: Level 1 (Foundation KSL) is KES 10,000, Level 2 (Conversational KSL) is KES 9,500, Level 3 (Advanced KSL) is KES 9,500 per 3-month term, and Community Attachment is KES 6,500.",
  },
  {
    question: "When are the online and Nairobi in-person KSL classes held?",
    answer:
      "Live online classes run in the evening from 8:00 PM to 9:00 PM EAT: Level 1 on Wednesdays & Fridays, Level 2 on Tuesdays & Saturdays, and Level 3 on Mondays & Thursdays. Sunday in-person classes for all levels run every Sunday from 2:00 PM to 4:00 PM at Woodley Community Center, Adams Arcade, Ngong Road, Nairobi.",
  },
  {
    question: "When are your annual KSL intakes?",
    answer:
      "We hold three structured 3-month intakes every year: January, May, and September. You can sign up for your 3 free trial classes ahead of our upcoming January intake to secure your seat.",
  },
  {
    question: "Who teaches the Kenyan Sign Language classes?",
    answer:
      "Classes are led by native Deaf instructors from the vibrant Woodley Deaf Community in Nairobi. Learning directly from Deaf educators gives you authentic KSL grammar, natural facial expressions, and real Deaf cultural fluency rather than textbook memorization.",
  },
  {
    question: "Do I need any prior sign language experience to join Level 1?",
    answer:
      "No prior experience is needed. Level 1 is designed for complete beginners and comes with our 90-Day Fluency Guarantee: by the end of your first 3-month term, you will confidently introduce yourself and hold everyday conversations in KSL.",
  },
  {
    question: "Can I attend online KSL classes from outside Nairobi or abroad?",
    answer:
      "Yes. Students across Mombasa, Kisumu, Nakuru, Eldoret, and Kenyans in the diaspora attend our live 8:00–9:00 PM EAT video classes every week with full two-way feedback from our instructors.",
  },
  {
    question: "Where is Ephphatha Sign Language School located in Nairobi?",
    answer:
      "Our in-person classes take place at Woodley Community Center, Adams Arcade, along Ngong Road in Nairobi — easily accessible by public transport and private car.",
  },
];

const courseCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Ephphatha Kenyan Sign Language (KSL) Courses",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Course",
        name: "Kenyan Sign Language Level 1 (Foundation)",
        description:
          "3-month beginner KSL course taught by native Deaf instructors online (Wed & Fri 8–9 PM EAT) or Sundays in Nairobi (2–4 PM). Start with 3 FREE trial classes.",
        provider: {
          "@type": "EducationalOrganization",
          name: "Ephphatha Sign Language School",
          sameAs: "https://ephphathakenya.co.ke/",
        },
        offers: {
          "@type": "Offer",
          price: "10000",
          priceCurrency: "KES",
          category: "3-Month Term",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Course",
        name: "Kenyan Sign Language Level 2 (Conversational)",
        description:
          "3-month intermediate KSL course focused on conversational fluency and receptive skills, online (Tue & Sat 8–9 PM EAT) or Sundays in Nairobi.",
        provider: {
          "@type": "EducationalOrganization",
          name: "Ephphatha Sign Language School",
          sameAs: "https://ephphathakenya.co.ke/",
        },
        offers: {
          "@type": "Offer",
          price: "9500",
          priceCurrency: "KES",
          category: "3-Month Term",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Course",
        name: "Kenyan Sign Language Level 3 (Advanced)",
        description:
          "3-month advanced KSL course for complex conversations and interpretation readiness, online (Mon & Thu 8–9 PM EAT) or Sundays in Nairobi.",
        provider: {
          "@type": "EducationalOrganization",
          name: "Ephphatha Sign Language School",
          sameAs: "https://ephphathakenya.co.ke/",
        },
        offers: {
          "@type": "Offer",
          price: "9500",
          priceCurrency: "KES",
          category: "3-Month Term",
        },
      },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <JsonLd data={courseCatalogSchema} />
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />
      <HeroSection />
      <main>
        <ProblemAgitation />
        <Solution />
        <GodfatherOffer />
        <Courses />
        <Testimonials />
        <About />
        <FaqSection items={HOME_FAQS} />
      </main>
      <Footer />
    </div>
  );
}
