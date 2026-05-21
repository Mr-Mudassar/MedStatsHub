import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { CTASection } from "@/components/sections/CTASection";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";
import { specialties, getSpecialtyBySlug } from "@/content/specialties";
import {
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Phone,
  FileCheck,
  Shield,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);
  if (!specialty) return {};

  return {
    title: specialty.metaTitle,
    description: specialty.metaDescription,
    alternates: {
      canonical: `https://medstatshub.com/specialties/${slug}`,
    },
  };
}

export default async function SpecialtyPage({ params }: PageProps) {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);
  if (!specialty) notFound();

  const Icon = specialty.icon;
  const relatedSpecialties = specialties
    .filter((s) => s.slug !== slug)
    .slice(0, 4);

  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          { name: "Specialties", url: "https://medstatshub.com/specialties" },
          {
            name: specialty.shortTitle,
            url: `https://medstatshub.com/specialties/${slug}`,
          },
        ])}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-navy via-navy-light to-navy py-16 lg:py-22">
        {/* Diagonal slash pattern */}
        <div className="absolute inset-0">
          <div
            className="absolute top-0 right-0 w-[60%] h-full bg-primary/10 origin-top-right"
            style={{
              clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0% 100%)",
            }}
          />
          <div
            className="absolute top-0 right-0 w-[55%] h-full bg-primary/5 origin-top-right"
            style={{
              clipPath: "polygon(35% 0, 100% 0, 100% 100%, 5% 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <Container className="relative z-10">
          <ScrollReveal>
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/specialties"
                className="hover:text-primary transition-colors"
              >
                Specialties
              </Link>
              <span>/</span>
              <span className="text-primary">{specialty.shortTitle}</span>
            </nav>

            <div className="max-w-3xl">
              {/* Icon in glowing circle */}
              <div className="relative w-20 h-20 mb-8">
                <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse" />
                <div className="absolute -inset-1.5 rounded-full border-2 border-primary/30" />
                <div className="relative w-full h-full rounded-full bg-primary/15 flex items-center justify-center border border-primary/25">
                  <Icon className="h-9 w-9 text-primary" />
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {specialty.title}
              </h1>
              <p className="mt-5 text-lg text-white/50 leading-relaxed max-w-2xl">
                {specialty.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/free-consultation"
                  className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
                >
                  Get Free Audit <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors border border-white/10 backdrop-blur-sm"
                >
                  <Phone className="h-4 w-4" /> Contact Us
                </Link>
              </div>
            </div>

            {/* Horizontal stats bar */}
            <div className="mt-10 flex flex-wrap gap-4 sm:gap-0 sm:divide-x sm:divide-white/10">
              {[
                { value: "96%+", label: "Clean Claims" },
                { value: "30-Day", label: "Average A/R" },
                { value: "< 4%", label: "Denial Rate" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 rounded-xl sm:rounded-none bg-white/5 sm:bg-transparent px-5 py-3 sm:px-8 sm:first:pl-0 backdrop-blur-sm"
                >
                  <span className="text-xl font-bold text-primary">
                    {stat.value}
                  </span>
                  <span className="text-sm text-white/50">{stat.label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              {/* Overview */}
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-charcoal mb-4">
                  Overview
                </h2>
                <p className="text-muted leading-relaxed mb-10 text-lg">
                  {specialty.longDescription}
                </p>
              </ScrollReveal>

              {/* Common Procedure Codes */}
              <ScrollReveal delay={0.1}>
                <h2 className="text-2xl font-bold text-charcoal mb-4">
                  Common Procedure Codes
                </h2>
                <div className="space-y-3 mb-10">
                  {specialty.commonCodes.map((code, index) => (
                    <ScrollReveal key={code} delay={0.05 * index}>
                      <div className="flex items-start gap-3 p-4 rounded-xl bg-light border border-border hover:border-green/30 hover:shadow-sm transition-all duration-300">
                        <CheckCircle className="h-5 w-5 text-green shrink-0 mt-0.5" />
                        <span className="text-sm text-charcoal font-medium">
                          {code}
                        </span>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </ScrollReveal>

              {/* Billing Challenges */}
              <ScrollReveal delay={0.2}>
                <h2 className="text-2xl font-bold text-charcoal mb-4">
                  Billing Challenges We Solve
                </h2>
                <div className="space-y-3">
                  {specialty.challenges.map((challenge, index) => (
                    <ScrollReveal key={challenge} delay={0.05 * index}>
                      <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/3 border border-primary/10 hover:border-primary/25 hover:shadow-sm transition-all duration-300">
                        <AlertTriangle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-charcoal">
                          {challenge}
                        </span>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Free Audit CTA Card */}
              <ScrollReveal direction="right">
                <Card
                  hover={false}
                  className="bg-linear-to-br from-primary/5 to-green/5 border-primary/20"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center mb-4">
                    <FileCheck className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-charcoal mb-2">
                    Free Billing Audit
                  </h3>
                  <p className="text-sm text-muted mb-5 leading-relaxed">
                    Discover how much revenue your{" "}
                    {specialty.shortTitle.toLowerCase()} practice could be
                    recovering.
                  </p>
                  <Link
                    href="/free-consultation"
                    className="inline-flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors w-full justify-center"
                  >
                    Get Started <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              </ScrollReveal>

              {/* Why Choose Us Card */}
              <ScrollReveal direction="right" delay={0.1}>
                <Card hover={false} className="bg-light border-border">
                  <div className="w-12 h-12 rounded-xl bg-green/15 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-green" />
                  </div>
                  <h3 className="text-lg font-bold text-charcoal mb-3">
                    Why Choose Us
                  </h3>
                  <div className="space-y-3">
                    {[
                      "Certified specialty coders",
                      "96%+ clean claim rate",
                      "HIPAA compliant processes",
                      "Dedicated account manager",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green shrink-0" />
                        <span className="text-sm text-muted">{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </ScrollReveal>

              {/* Related Specialties Card */}
              <ScrollReveal direction="right" delay={0.2}>
                <Card hover={false}>
                  <h3 className="text-lg font-bold text-charcoal mb-4">
                    Other Specialties
                  </h3>
                  <div className="space-y-2">
                    {relatedSpecialties.map((related) => {
                      const RelatedIcon = related.icon;
                      return (
                        <Link
                          key={related.slug}
                          href={`/specialties/${related.slug}`}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-light transition-all duration-300 group border border-transparent hover:border-border"
                        >
                          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                            <RelatedIcon className="h-4 w-4 text-primary" />
                          </div>
                          <span className="text-sm font-medium text-charcoal group-hover:text-primary transition-colors">
                            {related.shortTitle}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-muted ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <Link
                      href="/specialties"
                      className="inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all"
                    >
                      View All Specialties <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
