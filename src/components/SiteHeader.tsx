"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const menuItems = [
  { name: "Courses & Fees", href: "/ksl-courses-fees/" },
  { name: "Online Classes", href: "/online-ksl-classes/" },
  { name: "Nairobi Classes", href: "/nairobi-sign-language-classes/" },
  { name: "KSL Guides", href: "/guides/" },
];

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center space-x-3", className)}>
      <img
        src="/ephphatha-logo.png"
        alt="Ephphatha Sign Language School"
        className="h-8 w-auto"
        width={32}
        height={32}
      />
      <span className="text-xl font-semibold text-foreground">Ephphatha</span>
    </div>
  );
};

export function SiteHeader() {
  const [menuState, setMenuState] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleFreeClassesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuState(false);
    const element = document.getElementById("free-classes");
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header>
      <nav
        data-state={menuState ? "active" : undefined}
        className="fixed top-0 left-0 right-0 z-30 w-full px-2 group"
      >
        <div
          className={cn(
            "mx-auto mt-2 max-w-6xl px-6 transition-all duration-300 lg:px-12",
            isScrolled
              ? "bg-background/85 max-w-5xl rounded-2xl border backdrop-blur-lg shadow-sm lg:px-6"
              : "bg-background/70 rounded-2xl backdrop-blur-sm"
          )}
        >
          <div
            className={cn(
              "relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4",
              isScrolled && "lg:gap-4"
            )}
          >
            <div className="flex w-full justify-between lg:w-auto">
              <Link
                href="/"
                aria-label="Ephphatha Sign Language School Home"
                className="flex items-center space-x-2"
                onClick={() => setMenuState(false)}
              >
                <Logo />
              </Link>

              <button
                type="button"
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
              >
                <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
              </button>
            </div>

            <div className="hidden lg:block">
              <ul
                className={cn(
                  "flex gap-7 text-sm transition-all duration-300",
                  isScrolled && "gap-5"
                )}
              >
                {menuItems.map((item) => {
                  const isActive = pathname === item.href || pathname === item.href.replace(/\/$/, "");
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block duration-150 font-medium",
                          isActive
                            ? "text-red-600"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="bg-background group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-4 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
              <div className="lg:hidden">
                <ul className="space-y-5 text-base">
                  <li>
                    <Link
                      href="/"
                      onClick={() => setMenuState(false)}
                      className="text-muted-foreground hover:text-foreground block duration-150 font-medium"
                    >
                      Home
                    </Link>
                  </li>
                  {menuItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuState(false)}
                        className="text-muted-foreground hover:text-foreground block duration-150 font-medium"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Call or WhatsApp:</p>
                  <a
                    href="tel:+254717297022"
                    onClick={() => trackEvent("phone_click", { link_location: "header" })}
                    className="text-foreground font-medium hover:text-red-600 transition-colors"
                  >
                    +254 717 297 022
                  </a>
                </div>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit lg:items-center lg:flex-row lg:space-y-0">
                <div
                  className={cn(
                    "hidden xl:block text-sm text-muted-foreground mr-2 transition-all duration-300",
                    isScrolled && "xl:hidden"
                  )}
                >
                  <a
                    href="tel:+254717297022"
                    onClick={() => trackEvent("phone_click", { link_location: "header" })}
                    className="hover:text-red-600 transition-colors whitespace-nowrap"
                  >
                    +254 717 297 022
                  </a>
                </div>
                <Button
                  asChild
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <Link href="/#free-classes" onClick={handleFreeClassesClick}>
                    <span>Get 3 Free Classes</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default SiteHeader;
