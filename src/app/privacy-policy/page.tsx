import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  ShieldCheck,
  Database,
  FileText,
  Lock,
  Users,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "MedStats Hub LLC privacy policy. Learn how we collect, use, and protect your personal and health information in compliance with HIPAA regulations.",
  alternates: { canonical: "https://medstatshub.com/privacy-policy" },
};

const sections = [
  {
    id: "introduction",
    number: "1",
    title: "Introduction",
    icon: FileText,
    content: (
      <p className="text-muted leading-relaxed">
        MedStats Hub LLC (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
        &ldquo;us&rdquo;) is committed to protecting the privacy and security of
        your personal information. This Privacy Policy explains how we collect,
        use, disclose, and safeguard your information when you visit our website
        medstatshub.com or use our services.
      </p>
    ),
  },
  {
    id: "information-collected",
    number: "2",
    title: "Information We Collect",
    icon: Database,
    content: (
      <>
        <p className="text-muted leading-relaxed mb-4">
          We may collect information about you in a variety of ways, including:
        </p>
        <ul className="list-disc pl-6 text-muted space-y-2">
          <li>
            Personal data: name, email address, phone number, practice
            information
          </li>
          <li>Usage data: browser type, IP address, pages visited</li>
          <li>
            Protected Health Information (PHI): as necessary for billing
            services, governed by HIPAA and our Business Associate Agreements
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    number: "3",
    title: "How We Use Your Information",
    icon: Users,
    content: (
      <>
        <p className="text-muted leading-relaxed mb-4">
          We use the information we collect to:
        </p>
        <ul className="list-disc pl-6 text-muted space-y-2">
          <li>Provide and maintain our medical billing services</li>
          <li>Respond to your inquiries and provide customer support</li>
          <li>
            Send administrative information, such as updates to our terms and
            policies
          </li>
          <li>Improve our website and services</li>
          <li>Comply with legal obligations and enforce our agreements</li>
        </ul>
      </>
    ),
  },
  {
    id: "hipaa",
    number: "4",
    title: "HIPAA Compliance",
    icon: ShieldCheck,
    content: (
      <p className="text-muted leading-relaxed">
        As a medical billing company, we are committed to maintaining full
        compliance with the Health Insurance Portability and Accountability Act
        (HIPAA). All Protected Health Information (PHI) is handled in accordance
        with HIPAA Privacy and Security Rules. We enter into Business Associate
        Agreements (BAAs) with all clients.
      </p>
    ),
  },
  {
    id: "data-security",
    number: "5",
    title: "Data Security",
    icon: Lock,
    content: (
      <p className="text-muted leading-relaxed">
        We implement appropriate technical and organizational security measures
        to protect your information, including encrypted data transmission,
        secure servers, access controls, and regular security audits.
      </p>
    ),
  },
  {
    id: "third-party",
    number: "6",
    title: "Third-Party Sharing",
    icon: Users,
    content: (
      <p className="text-muted leading-relaxed">
        We do not sell, trade, or rent your personal information to third
        parties. We may share information with trusted service providers who
        assist us in operating our website and services, subject to
        confidentiality agreements.
      </p>
    ),
  },
  {
    id: "contact",
    number: "7",
    title: "Contact Us",
    icon: Mail,
    content: (
      <>
        <p className="text-muted leading-relaxed mb-4">
          If you have questions about this Privacy Policy or our data practices,
          please contact us at:
        </p>
        <div className="rounded-xl bg-light border border-border p-5">
          <p className="font-semibold text-charcoal mb-2">MedStats Hub LLC</p>
          <p className="text-muted text-sm leading-relaxed">
            Email:{" "}
            <a
              href="mailto:info@medstatshub.com"
              className="text-primary hover:text-primary-dark transition-colors"
            >
              info@medstatshub.com
            </a>
            <br />
            Phone:{" "}
            <a
              href="tel:+18887919424"
              className="text-primary hover:text-primary-dark transition-colors"
            >
              (888) 791-9424
            </a>
            <br />
            Florida, United States
          </p>
        </div>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          {
            name: "Privacy Policy",
            url: "https://medstatshub.com/privacy-policy",
          },
        ])}
      />

      {/* Hero */}
      <section className="bg-linear-to-br from-navy via-navy-light to-navy py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-green rounded-full blur-3xl" />
        </div>
        <Container className="text-center relative z-10">
          <Badge variant="green" className="mb-6">
            <ShieldCheck className="h-3.5 w-3.5 mr-1.5" />
            Legal
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Privacy <span className="gradient-text">Policy</span>
          </h1>
          <p className="mt-4 text-gray-300">Last updated: May 2025</p>
        </Container>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            {/* Quick Nav */}
            <ScrollReveal>
              <nav className="rounded-2xl bg-light border border-border p-6 mb-12">
                <h2 className="text-sm font-semibold text-charcoal uppercase tracking-wider mb-3">
                  On this page
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="text-sm text-muted hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <span className="text-primary font-semibold">
                        {section.number}.
                      </span>
                      {section.title}
                    </a>
                  ))}
                </div>
              </nav>
            </ScrollReveal>

            {/* Sections */}
            {sections.map((section, index) => {
              const IconComponent = section.icon;
              return (
                <ScrollReveal key={section.id} delay={index * 0.05}>
                  <div
                    id={section.id}
                    className="mb-10 last:mb-0 scroll-mt-24"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary shrink-0">
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <h2 className="text-2xl font-bold text-charcoal">
                        {section.number}. {section.title}
                      </h2>
                    </div>
                    {section.content}
                  </div>
                </ScrollReveal>
              );
            })}

            {/* Back link */}
            <div className="mt-12 pt-8 border-t border-border">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
              >
                &larr; Back to Home
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
