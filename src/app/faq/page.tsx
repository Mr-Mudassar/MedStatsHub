import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";
import { generateFAQSchema } from "@/lib/schemas/faq";
import { faqs } from "@/content/faq";
import {
  HelpCircle,
  FileText,
  DollarSign,
  Settings,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Get answers to common questions about medical billing outsourcing, costs, HIPAA compliance, onboarding, and how MedStats Hub can help your practice.",
  alternates: { canonical: "https://medstatshub.com/faq" },
};

const categories = [
  {
    key: "general" as const,
    label: "General",
    icon: HelpCircle,
    description: "Common questions about medical billing outsourcing",
  },
  {
    key: "billing" as const,
    label: "Billing & Coding",
    icon: FileText,
    description: "Questions about claims, coding, and denials",
  },
  {
    key: "pricing" as const,
    label: "Pricing",
    icon: DollarSign,
    description: "Costs, fees, and return on investment",
  },
  {
    key: "process" as const,
    label: "Process & Onboarding",
    icon: Settings,
    description: "How we get started and work together",
  },
  {
    key: "compliance" as const,
    label: "Compliance",
    icon: ShieldCheck,
    description: "HIPAA, regulations, and data security",
  },
];

export default function FAQPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          { name: "FAQ", url: "https://medstatshub.com/faq" },
        ])}
      />
      <JsonLd data={generateFAQSchema(faqs)} />

      {/* Hero */}
      <section className="bg-white py-14 lg:py-20 border-b border-border">
        <Container className="text-center">
          <HelpCircle className="h-12 w-12 text-primary mx-auto mb-5" strokeWidth={1.5} />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
            Everything you need to know about our medical billing services.
            Can&apos;t find what you&apos;re looking for?{" "}
            <Link
              href="/free-consultation"
              className="text-primary hover:text-primary-dark underline underline-offset-4 transition-colors"
            >
              Contact us directly
            </Link>
            .
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <span
                  key={cat.key}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-gray-50 px-4 py-1.5 text-sm font-medium text-charcoal-light"
                >
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  {cat.label}
                </span>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FAQ Categories */}
      <section className="section-padding bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            {categories.map((category, index) => {
              const categoryFaqs = faqs.filter(
                (f) => f.category === category.key
              );
              if (categoryFaqs.length === 0) return null;

              const IconComponent = category.icon;

              return (
                <ScrollReveal key={category.key} delay={index * 0.1}>
                  <div className="mb-16 last:mb-0">
                    {/* Divider between categories */}
                    {index > 0 && (
                      <div className="mb-10 border-t border-border" />
                    )}
                    {/* Category Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary shrink-0">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-charcoal">
                          {category.label}
                        </h2>
                        <p className="text-sm text-muted">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <Accordion items={categoryFaqs} />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
