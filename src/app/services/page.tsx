import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { CTASection } from "@/components/sections/CTASection";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ArrowRight, CheckCircle } from "lucide-react";
import { services } from "@/content/services";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";

export const metadata: Metadata = {
  title: "Medical Billing Services",
  description:
    "Comprehensive medical billing services including billing, coding, RCM, denial management, credentialing, website development, and digital marketing for healthcare providers.",
  alternates: { canonical: "https://medstatshub.com/services" },
};

export default function ServicesPage() {
  const billingServices = services.filter(
    (s) =>
      ![
        "website-development",
        "digital-marketing",
        "healthcare-it-support",
      ].includes(s.slug)
  );
  const digitalServices = services.filter((s) =>
    ["website-development", "digital-marketing", "healthcare-it-support"].includes(
      s.slug
    )
  );

  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          { name: "Services", url: "https://medstatshub.com/services" },
        ])}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-navy via-navy-light to-navy py-20 lg:py-28">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-100 h-100 bg-primary/8 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-125 h-125 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-62.5 h-62.5 bg-green/5 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left - Content */}
            <div>
              <ScrollReveal direction="left">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white/90 text-sm font-medium mb-6 backdrop-blur-sm">
                  <CheckCircle className="h-4 w-4 text-green" />
                  Our Services
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1]">
                  Complete Revenue Cycle{" "}
                  <span className="gradient-text">Solutions</span>
                </h1>
                <p className="mt-5 text-lg text-white/50 max-w-xl leading-relaxed">
                  From medical billing and coding to website development and digital
                  marketing — we provide everything healthcare providers need to thrive.
                </p>
                <div className="mt-6 flex flex-col gap-2">
                  {[
                    "End-to-End Revenue Cycle Management",
                    "96%+ First-Pass Clean Claim Rate",
                    "HIPAA Compliant & Certified Team",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-white/60">
                      <CheckCircle className="h-4 w-4 text-green shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right - Image */}
            <ScrollReveal direction="right" className="hidden lg:block">
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/30">
                  <Image
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=500&fit=crop&crop=center"
                    alt="Healthcare professional reviewing medical billing records"
                    width={600}
                    height={500}
                    className="w-full h-auto object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/60 via-transparent to-transparent" />
                </div>
                {/* Floating stat card */}
                <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-charcoal">11+</div>
                    <div className="text-xs text-muted">Specialized Services</div>
                  </div>
                </div>
                {/* Decorative ring */}
                <div className="absolute -top-6 -right-6 w-28 h-28 border-4 border-primary/20 rounded-full" />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Billing Services */}
      <section className="section-padding bg-white">
        <Container>
          <ScrollReveal>
            <SectionHeading
              badge="Revenue Cycle"
              title="Medical Billing & RCM Services"
              subtitle="Our core medical billing services designed to maximize your revenue and minimize administrative burden."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {billingServices.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              const accentColor = isEven ? "primary" : "navy";
              return (
                <ScrollReveal key={service.slug} delay={index * 0.08}>
                  <Link href={`/services/${service.slug}`} className="group block h-full">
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
                        <h3
                          className={`text-xl font-bold text-charcoal mb-3 transition-colors duration-300 group-hover:text-${accentColor}`}
                        >
                          {service.shortTitle}
                        </h3>
                        <p className="text-muted leading-relaxed mb-4 text-sm">
                          {service.description}
                        </p>
                        <span
                          className={`inline-flex items-center gap-1 text-${accentColor} font-semibold text-sm group-hover:gap-2 transition-all`}
                        >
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

      {/* Digital Services */}
      <section className="section-padding bg-light">
        <Container>
          <ScrollReveal>
            <SectionHeading
              badge="Digital Solutions"
              title="Website Development & Marketing"
              subtitle="Grow your practice's online presence with our healthcare-specific digital services."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {digitalServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <ScrollReveal key={service.slug} delay={index * 0.1}>
                  <Link href={`/services/${service.slug}`} className="group block h-full">
                    <Card className="h-full relative overflow-hidden">
                      {/* Number watermark */}
                      <span className="absolute top-3 right-4 text-7xl font-bold text-light select-none pointer-events-none">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="relative z-10">
                        <div className="w-14 h-14 rounded-xl bg-green/10 flex items-center justify-center mb-5 group-hover:bg-green transition-all duration-300">
                          <Icon className="h-7 w-7 text-green group-hover:text-white transition-colors duration-300" />
                        </div>
                        <h3 className="text-xl font-bold text-charcoal mb-3 group-hover:text-green transition-colors duration-300">
                          {service.shortTitle}
                        </h3>
                        <p className="text-muted leading-relaxed mb-4 text-sm">
                          {service.description}
                        </p>
                        <span className="inline-flex items-center gap-1 text-green font-semibold text-sm group-hover:gap-2 transition-all">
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
