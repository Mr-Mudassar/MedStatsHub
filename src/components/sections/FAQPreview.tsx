"use client";

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateFAQSchema } from "@/lib/schemas/faq";
import { faqs } from "@/content/faq";
import { ArrowRight } from "lucide-react";

const previewFaqs = faqs.slice(0, 5);

export function FAQPreview() {
  return (
    <section className="section-padding bg-light">
      <JsonLd data={generateFAQSchema(previewFaqs)} />
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left side - image + heading */}
          <ScrollReveal direction="left">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal leading-tight mb-4">
              Frequently Asked{" "}
              <span className="text-primary">Questions</span>
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              Get answers to the most common questions about medical billing outsourcing.
            </p>
            <div className="relative rounded-2xl overflow-hidden shadow-lg hidden lg:block">
              <Image
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&h=350&fit=crop"
                alt="Medical billing expert ready to help"
                width={500}
                height={350}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <div className="text-lg font-bold">Have more questions?</div>
                <Link href="/contact" className="text-sm text-primary hover:underline">
                  Contact our team →
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Right side - FAQ accordion */}
          <ScrollReveal direction="right">
            <Accordion items={previewFaqs} />
            <div className="mt-8">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                View All FAQs <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
