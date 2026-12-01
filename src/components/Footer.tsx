"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_URL =
  "https://wa.me/254717297022?text=Hi%20Paul%2C%20I%27d%20like%20to%20learn%20more%20about%20Kenyan%20Sign%20Language%20classes%20at%20Ephphatha.";
const FREE_KSL_PDF_URL =
  "https://aojlbhvjvoxofdzzjrud.supabase.co/storage/v1/object/public/Learn%20Kenyan%20Sign%20Language%20in%201%20hour/Learn%20Kenyan%20Sign%20Language%20in%201%20hour%20(FREE).pdf";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "KSL Courses & Fees", href: "/ksl-courses-fees/" },
    { label: "Online KSL Classes", href: "/online-ksl-classes/" },
    { label: "Nairobi In-Person Classes", href: "/nairobi-sign-language-classes/" },
    { label: "Claim 3 Free Classes", href: "/#free-classes" },
  ];

  const resources = [
    { label: "KSL Guides & Articles", href: "/guides/", external: false },
    { label: "Free 1-Hour KSL PDF", href: FREE_KSL_PDF_URL, external: true },
    { label: "Student Portal", href: "https://learn.ephphathakenya.co.ke/", external: true },
    { label: "Google Maps Directions", href: "https://maps.app.goo.gl/uLfxVu2AFN4teX736", external: true },
    { label: "Frequently Asked Questions", href: "/#faq", external: false },
  ];

  const handleFreeClassesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const element = document.getElementById("free-classes");
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand & Mission */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">
              Ephphatha Sign Language School
            </h3>
            <p className="text-slate-300 mb-6 leading-relaxed max-w-md">
              Bridging the communication gap through authentic Kenyan Sign
              Language education. Join our vibrant community and discover the
              beauty of Deaf culture.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-red-400 shrink-0" />
                <a
                  href="https://maps.app.goo.gl/uLfxVu2AFN4teX736"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-300 hover:text-red-400 transition-colors"
                >
                  Woodley Community Center, Adams Arcade, Ngong Road, Nairobi
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-red-400 shrink-0" />
                <a
                  href="mailto:paul@ephphathakenya.co.ke"
                  className="text-sm text-slate-300 hover:text-red-400 transition-colors"
                >
                  paul@ephphathakenya.co.ke
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-red-400 shrink-0" />
                <a
                  href="tel:+254717297022"
                  onClick={() =>
                    trackEvent("phone_click", { link_location: "footer" })
                  }
                  className="text-sm text-slate-300 hover:text-red-400 transition-colors"
                >
                  +254 717 297 022
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-slate-100">
              Programs
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-red-400 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-slate-100">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {resources.map((resource) => (
                <li key={resource.label}>
                  {resource.external ? (
                    <a
                      href={resource.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-red-400 transition-colors duration-200 text-sm"
                    >
                      {resource.label}
                    </a>
                  ) : (
                    <Link
                      href={resource.href}
                      className="text-slate-400 hover:text-red-400 transition-colors duration-200 text-sm"
                    >
                      {resource.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="text-center">
            <h4 className="text-2xl font-bold mb-4 text-slate-100">
              Ready to Start Your KSL Journey?
            </h4>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Start with 3 FREE trial classes â€” online (8:00â€“9:00 PM EAT) or in
              person every Sunday at Adams Arcade, Nairobi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild variant="cta" size="lg" className="px-8">
                <Link href="/#free-classes" onClick={handleFreeClassesClick}>
                  Claim Your 3 FREE Classes
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="px-8 bg-transparent border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-slate-100"
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { link_location: "footer" })
                  }
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-xs text-slate-400">
            <Link
              href="/privacy-policy/"
              className="hover:text-red-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service/"
              className="hover:text-red-400 transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/data-deletion/"
              className="hover:text-red-400 transition-colors"
            >
              Data Deletion
            </Link>
          </div>

          <div className="text-center md:text-right">
            <p className="text-slate-400 text-sm">
              Â© {new Date().getFullYear()} Ephphatha Sign Language School. All
              rights reserved.
            </p>
            <p className="text-slate-500 text-xs mt-2">
              Designed by{" "}
              <a
                href="https://www.linkedin.com/in/paul-wakoli/"
                className="text-red-400 hover:text-red-300 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Paul Wakoli
              </a>
              , who learned KSL here, interpreted part-time, and now builds
              websites.
            </p>
            <p className="text-slate-500 text-xs mt-4 max-w-lg md:ml-auto border-t border-slate-700/50 pt-4">
              Ephphatha Sign Language School is a specialized educational
              project and subsidiary division proudly operated under the
              corporate umbrella of{" "}
              <a
                href="https://eris.co.ke/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-red-400 underline transition-colors"
              >
                Eris Engineering Ltd.
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
