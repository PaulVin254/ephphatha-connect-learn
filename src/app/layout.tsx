import type { Metadata } from "next";
import Script from "next/script";
import Providers from "@/components/Providers";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

const SITE_URL = "https://ephphathakenya.co.ke";
const OG_IMAGE = `${SITE_URL}/sign-language-students.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Kenyan Sign Language (KSL) Courses in Nairobi & Online | 3 Free Classes â€” Ephphatha",
    template: "%s | Ephphatha Sign Language School",
  },
  description:
    "Learn Kenyan Sign Language (KSL) online (8â€“9 PM EAT) or in-person every Sunday at Adams Arcade, Nairobi with native Deaf instructors. Start with 3 FREE trial classes. January, May & September intakes.",
  keywords: [
    "Kenyan Sign Language course",
    "sign language courses in Kenya",
    "sign language schools in Nairobi",
    "online KSL classes Kenya",
    "free sign language classes Kenya",
    "learn Kenyan Sign Language",
    "KSL course fees Kenya",
    "Woodley Deaf Community Nairobi",
    "Ephphatha Sign Language School",
  ],
  authors: [{ name: "Ephphatha Sign Language School" }],
  creator: "Ephphatha Sign Language School",
  publisher: "Ephphatha Sign Language School",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: `${SITE_URL}/`,
    siteName: "Ephphatha Sign Language School",
    title:
      "Kenyan Sign Language (KSL) Courses in Nairobi & Online | 3 Free Classes â€” Ephphatha",
    description:
      "Learn Kenyan Sign Language from native Deaf instructors at Adams Arcade, Nairobi or live online (8â€“9 PM EAT). Try 3 classes FREE before you pay.",
    images: [
      {
        url: OG_IMAGE,
        width: 1600,
        height: 900,
        alt: "Ephphatha Sign Language School students learning Kenyan Sign Language",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Kenyan Sign Language (KSL) Courses in Nairobi & Online | 3 Free Classes â€” Ephphatha",
    description:
      "Learn authentic KSL from native Deaf instructors in Nairobi or online. Try 3 classes FREE before enrolling.",
    images: [OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/ephphatha-logo.svg", type: "image/svg+xml" },
    ],
  },
  other: {
    "geo.region": "KE-30",
    "geo.placename": "Nairobi, Kenya",
    "geo.position": "-1.3001;36.7819",
    ICBM: "-1.3001, 36.7819",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "Ephphatha Sign Language School",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/ephphatha-logo.png`,
      image: OG_IMAGE,
      description:
        "Kenyan Sign Language (KSL) school led by native Deaf instructors from the Woodley Deaf Community in Adams Arcade, Nairobi, offering live evening online classes and Sunday in-person sessions.",
      telephone: "+254717297022",
      email: "paul@ephphathakenya.co.ke",
      priceRange: "KES 6,500 - KES 10,000",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Woodley Community Center, Adams Arcade, Ngong Road",
        addressLocality: "Nairobi",
        addressRegion: "Nairobi County",
        addressCountry: "KE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -1.3001,
        longitude: 36.7819,
      },
      hasMap: "https://maps.app.goo.gl/uLfxVu2AFN4teX736",
      areaServed: [
        { "@type": "City", name: "Nairobi" },
        { "@type": "Country", name: "Kenya" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "10:00",
          closes: "15:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "14:00",
          closes: "16:00",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+254717297022",
        contactType: "admissions",
        email: "paul@ephphathakenya.co.ke",
        availableLanguage: ["English", "Swahili", "Kenyan Sign Language"],
      },
      sameAs: [
        "https://www.facebook.com/profile.php?id=100007004383095",
      ],
      knowsAbout: [
        "Kenyan Sign Language (KSL)",
        "Deaf Culture in Kenya",
        "Online Sign Language Classes",
        "Nairobi Sign Language Training",
        "Kenyan Sign Language Certification",
      ],
      parentOrganization: {
        "@type": "Organization",
        name: "Eris Engineering Ltd",
        url: "https://eris.co.ke/",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Ephphatha Sign Language School",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-KE",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,900&display=swap"
          rel="stylesheet"
        />
        <JsonLd data={organizationSchema} />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MSG3R8DLTH"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MSG3R8DLTH');
          `}
        </Script>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
