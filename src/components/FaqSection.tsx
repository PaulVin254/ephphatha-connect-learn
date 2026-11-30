"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { FaqItem } from "@/lib/faq-schema";

interface FaqSectionProps {
  id?: string;
  badge?: string;
  heading?: string;
  subheading?: string;
  items: FaqItem[];
}

export default function FaqSection({
  id = "faq",
  badge = "Frequently Asked Questions",
  heading = "Everything You Need to Know About Learning KSL",
  subheading = "Clear answers on fees, online and Sunday Nairobi schedules, intakes, and your 3 free trial classes.",
  items,
}: FaqSectionProps) {
  return (
    <section className="py-20 bg-background" id={id}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge className="mb-4 px-4 py-1.5 bg-primary/10 text-primary border-primary/20">
            {badge}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{heading}</h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {subheading}
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="w-full space-y-3"
        >
          {items.map((item, idx) => (
            <AccordionItem
              key={idx}
              value={`faq-${idx}`}
              className="border border-border rounded-xl px-6 bg-card"
            >
              <AccordionTrigger className="text-left text-base md:text-lg font-semibold hover:no-underline py-5">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-5">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
