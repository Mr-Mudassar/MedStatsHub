import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";
import { generateFAQSchema } from "@/lib/schemas/faq";
import { services, getServiceBySlug } from "@/content/services";
import {
  CheckCircle,
  ArrowRight,
  Phone,
  Star,
  Zap,
  TrendingUp,
  Clock,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `https://medstatshub.com/services/${slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `https://medstatshub.com/services/${slug}`,
    },
  };
}

const quickFacts = [
  { label: "Clean Claim Rate", value: "96%+", icon: Star },
  { label: "Avg Days in A/R", value: "30 Days", icon: Clock },
  { label: "Denial Rate", value: "< 4%", icon: TrendingUp },
  { label: "Onboarding", value: "2-4 Weeks", icon: Zap },
];

const heroImages: Record<string, string> = {
  "medical-billing":
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
  "medical-coding":
    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=400&fit=crop",
  "revenue-cycle-management":
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  "denial-management":
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
  "provider-credentialing":
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop",
  "eligibility-verification":
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
  "accounts-receivable-management":
    "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600&h=400&fit=crop",
  "medical-billing-audit":
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
  "website-development":
    "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop",
  "digital-marketing":
    "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&h=400&fit=crop",
  "healthcare-it-support":
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
};

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const relatedServices = services
    .filter((s) => s.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          { name: "Services", url: "https://medstatshub.com/services" },
          {
            name: service.shortTitle,
            url: `https://medstatshub.com/services/${slug}`,
          },
        ])}
      />
      {service.faq.length > 0 && (
        <JsonLd data={generateFAQSchema(service.faq)} />
      )}

      {/* Hero */}
      <section className="relative bg-linear-to-br from-navy via-navy-light to-navy py-20 lg:py-28 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-125 h-125 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-100 h-100 bg-green/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="relative z-10">
              <nav className="flex items-center gap-2 text-sm text-white/50 mb-8">
                <Link
                  href="/"
                  className="hover:text-primary transition-colors"
                >
                  Home
                </Link>
                <span>/</span>
                <Link
                  href="/services"
                  className="hover:text-primary transition-colors"
                >
                  Services
                </Link>
                <span>/</span>
                <span className="text-primary">{service.shortTitle}</span>
              </nav>

              <div className="w-16 h-16 rounded-2xl bg-primary/10 backdrop-blur-sm border border-primary/20 flex items-center justify-center mb-6">
                <Icon className="h-8 w-8 text-primary" />
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {service.title}
              </h1>

              <p className="mt-5 text-lg text-white/60 leading-relaxed max-w-xl">
                {service.description}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/free-consultation"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
                >
                  Get Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="tel:+18887919424"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  (888) 791-9424
                </Link>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/30">
                <Image
                  src={heroImages[slug] || "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop"}
                  alt={`${service.shortTitle} - Professional service illustration`}
                  width={600}
                  height={400}
                  className="object-cover w-full h-auto"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-navy/60 via-transparent to-transparent" />
              </div>
              {/* Floating stat badge */}
              <div className="absolute -bottom-4 -left-4 glass-dark rounded-xl px-5 py-3 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green/20 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-green" />
                  </div>
                  <div>
                    <p className="text-xs text-white/50">Clean Claim Rate</p>
                    <p className="text-lg font-bold text-white">96%+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Overview */}
              <div className="mb-12">
                <Badge variant="primary" className="mb-4">
                  Overview
                </Badge>
                <h2 className="text-3xl font-bold text-charcoal mb-4">
                  About This Service
                </h2>
                <p className="text-muted leading-relaxed text-lg">
                  {service.longDescription}
                </p>
              </div>

              {/* Features Grid */}
              <div className="mb-12">
                <Badge variant="primary" className="mb-4">
                  What&apos;s Included
                </Badge>
                <h2 className="text-3xl font-bold text-charcoal mb-6">
                  Service Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, index) => (
                    <div
                      key={feature}
                      className="flex items-start gap-4 p-4 rounded-xl bg-light border border-border/50 hover:shadow-md hover:shadow-primary/5 transition-all duration-300"
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                          index % 2 === 0
                            ? "bg-primary/10"
                            : "bg-green/10"
                        }`}
                      >
                        <CheckCircle
                          className={`h-5 w-5 ${
                            index % 2 === 0
                              ? "text-primary"
                              : "text-green"
                          }`}
                        />
                      </div>
                      <span className="text-sm font-medium text-charcoal leading-snug pt-2">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-12">
                <Badge variant="green" className="mb-4">
                  Key Benefits
                </Badge>
                <h2 className="text-3xl font-bold text-charcoal mb-6">
                  Why Choose Us
                </h2>
                <div className="space-y-4">
                  {service.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-start gap-4 p-4 rounded-xl hover:bg-green/5 transition-colors duration-200"
                    >
                      <div className="w-8 h-8 rounded-full bg-green/10 flex items-center justify-center shrink-0">
                        <CheckCircle className="h-5 w-5 text-green" />
                      </div>
                      <span className="text-muted text-base pt-1">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              {service.faq.length > 0 && (
                <div>
                  <Badge variant="secondary" className="mb-4">
                    FAQ
                  </Badge>
                  <h2 className="text-3xl font-bold text-charcoal mb-6">
                    Frequently Asked Questions
                  </h2>
                  <Accordion items={service.faq} />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="rounded-2xl bg-linear-to-br from-primary to-navy p-0.5 shadow-xl shadow-primary/10">
                <div className="rounded-[14px] bg-white p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal mb-2">
                    Get a Free Consultation
                  </h3>
                  <p className="text-sm text-muted mb-6 leading-relaxed">
                    Schedule a free billing audit and discover how much
                    revenue you could be recovering.
                  </p>
                  <Link
                    href="/free-consultation"
                    className="inline-flex items-center gap-2 bg-linear-to-r from-primary to-primary-dark text-white px-5 py-3.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 w-full justify-center"
                  >
                    Get Started <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="tel:+18887919424"
                    className="mt-3 inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors w-full justify-center"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Or call (888) 791-9424
                  </Link>
                </div>
              </div>

              {/* Quick Facts Card */}
              <div className="rounded-2xl bg-navy p-6 relative overflow-hidden">
                {/* Decorative gradient orb */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-green/15 rounded-full blur-2xl" />

                <div className="relative z-10">
                  <Badge variant="accent" className="mb-4">
                    Quick Facts
                  </Badge>
                  <div className="space-y-4 mt-4">
                    {quickFacts.map((fact) => {
                      const FactIcon = fact.icon;
                      return (
                        <div
                          key={fact.label}
                          className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                        >
                          <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
                            <FactIcon className="h-4 w-4 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-white/40">
                              {fact.label}
                            </p>
                            <p className="text-sm font-bold text-white">
                              {fact.value}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Related Services */}
              <Card hover={false}>
                <h3 className="text-lg font-bold text-charcoal mb-4">
                  Related Services
                </h3>
                <div className="space-y-2">
                  {relatedServices.map((related, index) => {
                    const RelatedIcon = related.icon;
                    return (
                      <Link
                        key={related.slug}
                        href={`/services/${related.slug}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-light transition-colors group"
                      >
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            index % 2 === 0
                              ? "bg-primary/10"
                              : "bg-green/10"
                          }`}
                        >
                          <RelatedIcon
                            className={`h-5 w-5 ${
                              index % 2 === 0
                                ? "text-primary"
                                : "text-green"
                            }`}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-semibold text-charcoal group-hover:text-primary transition-colors block">
                            {related.shortTitle}
                          </span>
                          <span className="text-xs text-muted line-clamp-1">
                            {related.description}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
                      </Link>
                    );
                  })}
                </div>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  View All Services
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
