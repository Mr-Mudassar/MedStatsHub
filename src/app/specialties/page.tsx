import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { CTASection } from "@/components/sections/CTASection";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ArrowRight, CheckCircle, Stethoscope } from "lucide-react";
import { specialties } from "@/content/specialties";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";

export const metadata: Metadata = {
  title: "Medical Billing Specialties",
  description:
    "Expert medical billing services for 40+ specialties including cardiology, mental health, orthopedics, primary care, and more. Specialty-specific coding expertise.",
  alternates: { canonical: "https://medstatshub.com/specialties" },
};

export default function SpecialtiesPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          { name: "Specialties", url: "https://medstatshub.com/specialties" },
        ])}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-b from-navy via-navy-light to-navy pb-32 pt-20 lg:pt-28">
        {/* Grid dot pattern background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
          />
          {/* Subtle radial glow behind center content */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-primary/10 rounded-full blur-[120px]" />
        </div>

        <Container className="relative z-10">
          <div className="flex flex-col items-center text-center">
            {/* Badge */}
            <ScrollReveal>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white/90 text-sm font-medium mb-6 backdrop-blur-sm">
                <Stethoscope className="h-4 w-4 text-green" />
                40+ Specialties Covered
              </span>
            </ScrollReveal>

            {/* Heading */}
            <ScrollReveal delay={0.1}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] max-w-3xl">
                Billing Expertise for{" "}
                <span className="gradient-text">Every Specialty</span>
              </h1>
            </ScrollReveal>

            {/* Subtitle */}
            <ScrollReveal delay={0.15}>
              <p className="mt-5 text-lg text-white/60 max-w-2xl leading-relaxed">
                Every medical specialty has unique coding requirements, payer
                rules, and compliance demands. Our certified coders bring deep,
                specialty-specific expertise so you never leave revenue on the
                table.
              </p>
            </ScrollReveal>

            {/* Stats row */}
            <ScrollReveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                {[
                  { value: "96%+", label: "Clean Claim Rate" },
                  { value: "40+", label: "Specialties" },
                  { value: "CPC", label: "Certified Coders" },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col items-center">
                    <span className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</span>
                    <span className="text-xs sm:text-sm text-white/40 mt-1">{stat.label}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Specialty icon chips */}
            <ScrollReveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                {specialties.slice(0, 8).map((specialty) => {
                  const Icon = specialty.icon;
                  return (
                    <Link
                      key={specialty.slug}
                      href={`/specialties/${specialty.slug}`}
                      className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/7 border border-white/8 backdrop-blur-sm text-white/80 text-sm font-medium transition-all duration-300 hover:bg-white/15 hover:border-white/20 hover:text-white hover:scale-105"
                    >
                      <Icon className="h-4 w-4 text-green shrink-0 transition-transform duration-300 group-hover:scale-110" />
                      {specialty.shortTitle}
                    </Link>
                  );
                })}
                <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-green/10 border border-green/20 text-green text-sm font-semibold">
                  +{specialties.length - 8} more
                </span>
              </div>
            </ScrollReveal>
          </div>
        </Container>

        {/* Bottom wave divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-16 sm:h-20 lg:h-24"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,60 C200,120 400,0 600,60 C800,120 1000,0 1200,60 L1200,120 L0,120 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="section-padding bg-white">
        <Container>
          <ScrollReveal>
            <SectionHeading
              badge="Our Specialties"
              title="Browse Our Specialties"
              subtitle="Click on a specialty to learn more about our specific billing expertise."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {specialties.map((specialty, index) => {
              const Icon = specialty.icon;
              const isEven = index % 2 === 0;
              return (
                <ScrollReveal key={specialty.slug} delay={index * 0.08}>
                  <Link
                    href={`/specialties/${specialty.slug}`}
                    className="group block h-full"
                  >
                    <Card className="h-full relative overflow-hidden">
                      {/* Number watermark */}
                      <span className="absolute top-3 right-4 text-7xl font-bold text-light select-none pointer-events-none">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="relative z-10">
                        <div
                          className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 ${
                            isEven
                              ? "bg-primary/10 group-hover:bg-primary"
                              : "bg-navy/10 group-hover:bg-navy"
                          }`}
                        >
                          <Icon
                            className={`h-7 w-7 transition-colors duration-300 ${
                              isEven
                                ? "text-primary group-hover:text-white"
                                : "text-navy group-hover:text-white"
                            }`}
                          />
                        </div>
                        <h3 className="text-xl font-bold text-charcoal mb-3 group-hover:text-primary transition-colors duration-300">
                          {specialty.shortTitle}
                        </h3>
                        <p className="text-muted leading-relaxed mb-4 text-sm">
                          {specialty.description}
                        </p>
                        <span className="inline-flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                          Learn More <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Card>
                  </Link>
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
