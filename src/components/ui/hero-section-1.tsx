"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { TextRotate } from "@/components/ui/text-rotate";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import FloatingImages from "@/components/ui/floating-images";
import { SiteHeader } from "@/components/SiteHeader";
import { scrollToFreeClassesForm } from "@/lib/scroll-utils";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring" as const,
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
};

const formerStudents = [
  {
    id: 1,
    name: "Evans Morekerwa",
    designation: "KSL Interpreter",
    image: "/former-student-evans.jpg",
  },
  {
    id: 2,
    name: "Fred Otieno",
    designation: "Community Leader",
    image: "/former-student-fred.jpg",
  },
  {
    id: 3,
    name: "Marion Chudu",
    designation: "KSL Interpreter",
    image: "/former-student-marion.jpg",
  },
  {
    id: 4,
    name: "Emmah Wakoli",
    designation: "Community Advocate",
    image: "/former-student-emmah.jpeg",
  },
];

export function HeroSection() {
  return (
    <>
      <SiteHeader />
      <div className="overflow-hidden">
        <div
          aria-hidden
          className="z-[2] absolute inset-0 pointer-events-none isolate opacity-50 contain-strict hidden lg:block"
        >
          <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
          <div className="h-[80rem] absolute left-0 top-0 w-56 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
          <div className="h-[80rem] -translate-y-[350px] absolute left-0 top-0 w-56 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
        </div>
        <section id="home">
          <div className="relative pt-24 md:pt-36">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--background)_75%)]"
            />
            <div className="mx-auto max-w-7xl px-6">
              <FloatingImages />

              <div className="text-center sm:mx-auto lg:mr-auto lg:mt-0 relative z-10">
                <AnimatedGroup variants={transitionVariants}>
                  <a
                    href="#free-classes"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToFreeClassesForm();
                    }}
                    className="hover:bg-background bg-muted group mx-auto flex w-fit items-center gap-4 rounded-full border p-1 pl-4 shadow-md shadow-black/5 transition-all duration-300"
                  >
                    <span className="text-foreground text-sm">
                      Try 3 classes FREE — Upcoming January Intake
                    </span>
                    <span className="block h-4 w-0.5 border-l bg-white"></span>

                    <div className="bg-background group-hover:bg-muted size-6 overflow-hidden rounded-full duration-500">
                      <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                        <span className="flex size-6">
                          <ArrowRight className="m-auto size-3" />
                        </span>
                        <span className="flex size-6">
                          <ArrowRight className="m-auto size-3" />
                        </span>
                      </div>
                    </div>
                  </a>

                  <h1 className="mt-8 max-w-4xl mx-auto text-balance text-4xl font-bold md:text-5xl lg:text-6xl lg:mt-16">
                    Learn Kenyan{" "}
                    <span className="inline-block lg:hidden">🇰🇪</span> Sign
                    Language{" "}
                    <span className="inline-block">
                      <TextRotate
                        words={["Faster", "Better", "Smarter"]}
                        className="bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent"
                      />
                    </span>
                  </h1>
                  <p className="mx-auto mt-6 max-w-2xl text-balance text-base md:text-lg leading-relaxed text-muted-foreground">
                    Learn from authentic Deaf instructors in the heart of
                    Woodley's thriving Deaf community in Nairobi — or join live
                    online classes from anywhere in Kenya. Stop guessing, start
                    signing with confidence.
                  </p>
                </AnimatedGroup>

                <AnimatedGroup
                  variants={{
                    container: {
                      visible: {
                        transition: {
                          staggerChildren: 0.05,
                          delayChildren: 0.75,
                        },
                      },
                    },
                    ...transitionVariants,
                  }}
                  className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row"
                >
                  <div
                    key={1}
                    className="bg-foreground/10 rounded-[14px] border p-0.5"
                  >
                    <Button
                      size="lg"
                      className="rounded-xl px-5 text-base"
                      onClick={scrollToFreeClassesForm}
                    >
                      <span className="text-nowrap">
                        Start 3 FREE Classes Today
                      </span>
                    </Button>
                  </div>
                  <Button
                    key={2}
                    asChild
                    size="lg"
                    variant="ghost"
                    className="h-10.5 rounded-xl px-5"
                  >
                    <Link href="/ksl-courses-fees/">
                      <span className="text-nowrap">
                        View Schedule & Fees
                      </span>
                    </Link>
                  </Button>
                </AnimatedGroup>
              </div>
            </div>

            <AnimatedGroup
              variants={{
                container: {
                  visible: {
                    transition: {
                      staggerChildren: 0.05,
                      delayChildren: 0.75,
                    },
                  },
                },
                ...transitionVariants,
              }}
            >
              <div className="relative -mr-56 mt-8 overflow-hidden px-2 sm:mr-0 sm:mt-12 md:mt-20">
                <div
                  aria-hidden
                  className="bg-gradient-to-b to-background absolute inset-0 z-10 from-transparent from-35%"
                />
                <div className="inset-shadow-2xs ring-background bg-background relative mx-auto max-w-6xl overflow-hidden rounded-2xl border p-4 shadow-lg shadow-zinc-950/15 ring-1">
                  <img
                    className="z-2 border-border/25 aspect-15/8 relative rounded-2xl border object-cover w-full"
                    src="/sign-language-students.jpg"
                    alt="Ephphatha Sign Language School students learning Kenyan Sign Language"
                    width="1600"
                    height="853"
                  />
                </div>
              </div>
            </AnimatedGroup>
          </div>
        </section>
        <section className="bg-background pb-16 pt-16 md:pb-32">
          <div className="relative m-auto max-w-5xl px-6">
            <div className="mx-auto mt-12 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-sm font-medium text-muted-foreground mb-6">
                  Join our successful graduates who are now fluent in Kenyan
                  Sign Language
                </h2>
                <AnimatedTooltip
                  items={formerStudents}
                  className="justify-center"
                />
                <p className="text-sm text-muted-foreground/80 mt-6">
                  No payment required • 90-Day fluency guarantee • Join the
                  first 10 students this month
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
