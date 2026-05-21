import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  Award,
  Shield,
  Heart,
  Target,
  Lightbulb,
  CheckCircle,
  Eye,
  TrendingUp,
  FileCheck,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MedStats Hub LLC, a Florida-based medical billing company providing expert RCM services to healthcare providers nationwide. Meet our certified team.",
  alternates: { canonical: "https://medstatshub.com/about" },
};

const values = [
  {
    icon: Target,
    title: "Accuracy First",
    description:
      "We maintain a 96%+ first-pass clean claim rate because accuracy is the foundation of successful billing.",
    accent: "primary" as const,
  },
  {
    icon: Shield,
    title: "Compliance Always",
    description:
      "HIPAA compliance isn't just a checkbox — it's embedded in every process, every system, and every team member.",
    accent: "green" as const,
  },
  {
    icon: Heart,
    title: "Client-Centered",
    description:
      "Every practice gets a dedicated account manager and personalized attention to their unique needs.",
    accent: "green" as const,
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description:
      "We leverage the latest technology and stay current with regulatory changes to keep our clients ahead.",
    accent: "primary" as const,
  },
];

const certifications = [
  { label: "HIPAA Compliant Operations", icon: ShieldCheck },
  { label: "CPC Certified Coders", icon: FileCheck },
  { label: "CCS Certified Specialists", icon: Award },
  { label: "CMRS Certified Revenue Specialists", icon: TrendingUp },
  { label: "Business Associate Agreements (BAAs)", icon: Shield },
  { label: "Regular Security Audits", icon: Eye },
];

const stats = [
  {
    value: "96%+",
    label: "Clean Claim Rate",
    description: "First-pass accuracy",
  },
  {
    value: "40+",
    label: "Specialties Served",
    description: "Across all disciplines",
  },
  {
    value: "30",
    label: "Avg Days in A/R",
    description: "Fast reimbursement",
  },
  {
    value: "<4%",
    label: "Denial Rate",
    description: "Industry-leading low",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          { name: "About Us", url: "https://medstatshub.com/about" },
        ])}
      />

      {/* ───────── Hero: Split Layout ───────── */}
      <section className="relative bg-linear-to-br from-navy via-navy-light to-navy overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-150 h-150 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 lg:py-28">
            {/* Left: Text content */}
            <ScrollReveal direction="left">
              <Badge variant="primary" className="mb-6 border border-primary/20 bg-primary/10">
                About MedStats Hub
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Your Trusted Partner in{" "}
                <span className="gradient-text">Healthcare Revenue</span>
              </h1>
              <p className="mt-6 text-lg text-white/60 max-w-xl leading-relaxed">
                MedStats Hub LLC is a Florida-based medical billing company
                dedicated to helping healthcare providers maximize revenue and
                minimize administrative burden through expert RCM services.
              </p>
              <div className="mt-8 flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green animate-pulse-dot" />
                  <span className="text-sm text-white/50">HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" />
                  <span className="text-sm text-white/50">Certified Coders</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green animate-pulse-dot" />
                  <span className="text-sm text-white/50">Nationwide Service</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Hero image */}
            <ScrollReveal direction="right" delay={0.2}>
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
                  <Image
                    src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=700&h=500&fit=crop"
                    alt="Healthcare professionals collaborating in a modern medical office"
                    width={700}
                    height={500}
                    className="object-cover w-full"
                    priority
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/40 via-transparent to-transparent" />
                </div>
                {/* Floating stat card */}
                <div className="absolute -bottom-6 -left-6 glass-dark rounded-xl p-4 shadow-xl">
                  <div className="text-2xl font-bold text-primary">96%+</div>
                  <div className="text-xs text-white/60">Clean Claim Rate</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* ───────── Story: Image + Text Side-by-Side ───────── */}
      <section className="section-padding bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Image */}
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=450&fit=crop"
                    alt="Medical billing team reviewing healthcare claims and documentation"
                    width={600}
                    height={450}
                    className="object-cover w-full"
                  />
                </div>
                {/* Decorative accent */}
                <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-2xl bg-primary/10" />
              </div>
            </ScrollReveal>

            {/* Right: Text content */}
            <ScrollReveal direction="right" delay={0.15}>
              <Badge variant="green" className="mb-4">
                Our Story
              </Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
                Built for{" "}
                <span className="text-primary">Healthcare Providers</span>
              </h2>
              <div className="mt-6 space-y-4 text-muted leading-relaxed text-lg">
                <p>
                  MedStats Hub was founded with a simple mission: to provide
                  healthcare providers with billing services that actually deliver
                  results. Too many practices struggle with denied claims, slow
                  reimbursements, and opaque billing processes that leave money on
                  the table.
                </p>
                <p>
                  Our team of certified medical billing professionals brings
                  together decades of combined experience across 40+ medical
                  specialties. We understand that every practice is unique, which
                  is why we take a personalized approach to revenue cycle
                  management.
                </p>
                <p>
                  Based in Florida and serving healthcare providers nationwide, we
                  combine cutting-edge technology with human expertise to deliver
                  consistent, measurable results.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <div className="h-1 w-12 rounded-full bg-primary" />
                <span className="text-sm font-semibold text-primary">
                  96%+ clean claim rate &bull; 30-day average A/R
                </span>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* ───────── Mission & Vision: Glass-morphism Cards ───────── */}
      <section className="relative section-padding bg-linear-to-br from-navy via-navy-light to-navy overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green/6 rounded-full blur-3xl" />
        </div>

        <Container className="relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12 lg:mb-16">
              <Badge variant="primary" className="mb-4 border border-primary/20 bg-primary/10">
                Purpose & Direction
              </Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Guided by <span className="gradient-text">Purpose</span>
              </h2>
              <p className="mt-4 text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
                Our mission and vision drive every decision we make and every
                claim we process.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal direction="left" delay={0.1}>
              <div className="glass-dark rounded-2xl p-8 lg:p-10 h-full">
                <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Our Mission
                </h3>
                <p className="text-white/60 leading-relaxed text-lg">
                  To empower healthcare providers with transparent, efficient, and
                  technology-driven billing solutions that maximize revenue, ensure
                  compliance, and allow them to focus on what matters most —
                  delivering exceptional patient care.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-1 w-8 rounded-full bg-primary" />
                  <span className="text-xs uppercase tracking-widest text-primary font-semibold">
                    Empowering Providers
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <div className="glass-dark rounded-2xl p-8 lg:p-10 h-full">
                <div className="w-14 h-14 rounded-xl bg-green/15 flex items-center justify-center mb-6">
                  <Lightbulb className="h-7 w-7 text-green" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Our Vision
                </h3>
                <p className="text-white/60 leading-relaxed text-lg">
                  To become the most trusted medical billing partner in the United
                  States by setting the industry standard for accuracy,
                  transparency, and client satisfaction in revenue cycle
                  management.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-1 w-8 rounded-full bg-green" />
                  <span className="text-xs uppercase tracking-widest text-green font-semibold">
                    Industry Leader
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* ───────── Values: 2x2 Grid with Alternating Accents ───────── */}
      <section className="section-padding bg-white">
        <Container>
          <ScrollReveal>
            <SectionHeading
              badge="Our Values"
              title="What Drives Us"
              subtitle="Our core values guide every decision we make and every claim we process."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              const isPrimary = value.accent === "primary";
              return (
                <ScrollReveal key={value.title} delay={index * 0.1}>
                  <div
                    className={`relative rounded-2xl p-8 border transition-shadow duration-300 hover:shadow-lg h-full ${
                      isPrimary
                        ? "bg-primary/3 border-primary/15 hover:shadow-primary/10"
                        : "bg-green/3 border-green/15 hover:shadow-green/10"
                    }`}
                  >
                    {/* Numbered corner accent */}
                    <span
                      className={`absolute top-4 right-4 text-6xl font-bold leading-none ${
                        isPrimary ? "text-primary/[0.07]" : "text-green/[0.07]"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${
                        isPrimary ? "bg-primary/10" : "bg-green/10"
                      }`}
                    >
                      <Icon
                        className={`h-7 w-7 ${
                          isPrimary ? "text-primary" : "text-green"
                        }`}
                      />
                    </div>
                    <h3 className="text-xl font-bold text-charcoal mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────── Stats: Visual Impact Section ───────── */}
      <section className="relative section-padding bg-light overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(1,133,253,0.08),transparent_50%)]" />
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(68,161,16,0.06),transparent_50%)]" />
        </div>

        <Container className="relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12 lg:mb-16">
              <Badge variant="primary" className="mb-4">
                By the Numbers
              </Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
                Results That{" "}
                <span className="text-primary">Speak for Themselves</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.1}>
                <div className="relative bg-white rounded-2xl p-6 lg:p-8 text-center border border-border shadow-sm hover:shadow-md transition-shadow duration-300">
                  {/* Top accent bar */}
                  <div
                    className={`absolute top-0 left-1/2 -translate-x-1/2 h-1 w-12 rounded-b-full ${
                      index % 2 === 0 ? "bg-primary" : "bg-green"
                    }`}
                  />
                  <div
                    className={`text-5xl lg:text-6xl font-bold mb-2 ${
                      index % 2 === 0 ? "text-primary" : "text-green"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-base font-semibold text-charcoal mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted">{stat.description}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── Certifications: Badge Layout with Icons ───────── */}
      <section className="section-padding bg-white">
        <Container>
          <ScrollReveal>
            <SectionHeading
              badge="Compliance & Certifications"
              title="Trusted & Certified"
              subtitle="We maintain the highest standards of compliance and professional certification to protect your practice."
            />
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {certifications.map((cert, index) => {
                const CertIcon = cert.icon;
                return (
                  <ScrollReveal key={cert.label} delay={index * 0.08}>
                    <div className="flex items-start gap-4 p-5 rounded-2xl bg-light border border-border hover:border-primary/30 hover:shadow-sm transition-all duration-300 h-full">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <CertIcon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-charcoal leading-snug">
                          {cert.label}
                        </span>
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <CheckCircle className="h-3.5 w-3.5 text-green" />
                          <span className="text-xs text-green font-medium">
                            Verified
                          </span>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Bottom trust note */}
            <ScrollReveal delay={0.5}>
              <div className="mt-10 text-center">
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-navy/5 border border-navy/10">
                  <ShieldCheck className="h-5 w-5 text-navy" />
                  <span className="text-sm text-navy font-medium">
                    All certifications are current and regularly audited for
                    compliance
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
