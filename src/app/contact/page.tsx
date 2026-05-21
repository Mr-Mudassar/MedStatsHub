"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Shield,
  ArrowRight,
} from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: "(888) 791-9424",
    href: "tel:+18887919424",
    description: "Mon-Fri, 8AM - 6PM EST",
    color: "primary" as const,
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@medstatshub.com",
    href: "mailto:info@medstatshub.com",
    description: "We respond within 24 hours",
    color: "green" as const,
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Florida, United States",
    href: null,
    description: "Serving providers nationwide",
    color: "navy" as const,
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Mon-Fri: 8AM - 6PM EST",
    href: null,
    description: "Weekend support available",
    color: "primary" as const,
  },
];

const colorMap = {
  primary: {
    bg: "bg-primary/10",
    border: "border-l-primary",
    icon: "text-primary",
    iconBg: "bg-primary/15",
  },
  green: {
    bg: "bg-green/10",
    border: "border-l-green",
    icon: "text-green",
    iconBg: "bg-green/15",
  },
  navy: {
    bg: "bg-navy/10",
    border: "border-l-navy",
    icon: "text-navy",
    iconBg: "bg-navy/15",
  },
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In production, this would call an API endpoint
    setSubmitted(true);
  }

  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          { name: "Contact", url: "https://medstatshub.com/contact" },
        ])}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-navy via-navy-light to-navy py-20 lg:py-28">
        {/* Radial gradient spot in top-right corner */}
        <div className="absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,_rgba(59,130,246,0.15)_0%,_transparent_70%)]" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 items-center gap-12 lg:gap-8">
            {/* Left content - 3 cols */}
            <div className="lg:col-span-3 text-left">
              <ScrollReveal>
                <div className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/15 shadow-[0_0_40px_rgba(59,130,246,0.3)]">
                  <Mail className="h-9 w-9 text-primary" />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
                  Let&apos;s Start a{" "}
                  <span className="gradient-text">Conversation</span>
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p className="mt-5 text-lg lg:text-xl text-gray-300 max-w-xl leading-relaxed">
                  Have a question or ready to optimize your billing? We&apos;re
                  here to help. Reach out and our team will get back to you
                  within 24 hours.
                </p>
              </ScrollReveal>
            </div>

            {/* Right cards - 2 cols, desktop only */}
            <div className="hidden lg:flex lg:col-span-2 flex-col gap-5">
              <ScrollReveal delay={0.2}>
                <a
                  href="tel:+18887919424"
                  className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white group-hover:text-primary transition-colors duration-200">
                      (888) 791-9424
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Mon-Fri, 8AM - 6PM EST
                    </p>
                  </div>
                </a>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <a
                  href="mailto:info@medstatshub.com"
                  className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-green/5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green/15">
                    <Mail className="h-6 w-6 text-green" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white group-hover:text-green transition-colors duration-200">
                      info@medstatshub.com
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      We respond within 24 hours
                    </p>
                  </div>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Form + Info */}
      <section className="section-padding bg-light">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              <ScrollReveal direction="left">
                <h2 className="text-2xl lg:text-3xl font-bold text-charcoal">
                  Contact{" "}
                  <span className="gradient-text">Information</span>
                </h2>
                <p className="mt-3 text-muted leading-relaxed">
                  Reach out through any of the methods below, or fill out the
                  form and we&apos;ll contact you promptly.
                </p>
              </ScrollReveal>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  const colors = colorMap[info.color];
                  return (
                    <ScrollReveal
                      key={info.title}
                      direction="left"
                      delay={0.1 * (index + 1)}
                    >
                      <div
                        className={`flex items-start gap-4 p-4 rounded-xl bg-white border-l-4 ${colors.border} shadow-sm hover:shadow-md transition-shadow duration-300`}
                      >
                        <div
                          className={`w-11 h-11 rounded-lg ${colors.iconBg} flex items-center justify-center shrink-0`}
                        >
                          <Icon className={`h-5 w-5 ${colors.icon}`} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-charcoal text-sm uppercase tracking-wide">
                            {info.title}
                          </h3>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-primary hover:text-primary-dark font-medium transition-colors inline-flex items-center gap-1 group"
                            >
                              {info.value}
                              <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                            </a>
                          ) : (
                            <p className="text-charcoal font-medium">
                              {info.value}
                            </p>
                          )}
                          <p className="text-sm text-muted mt-0.5">
                            {info.description}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>

              {/* Image / Office Visual */}
              <ScrollReveal direction="left" delay={0.5}>
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/medstatshub.png"
                    alt="MedStats Hub - Professional Medical Billing"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-white font-semibold text-lg">
                      MedStats Hub
                    </p>
                    <p className="text-gray-200 text-sm">
                      Your trusted partner in medical billing
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Map Placeholder */}
              <ScrollReveal direction="left" delay={0.6}>
                <div className="relative rounded-2xl overflow-hidden bg-white border border-border shadow-sm">
                  <div className="h-48 bg-linear-to-br from-slate to-light flex flex-col items-center justify-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <MapPin className="h-7 w-7 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-charcoal">
                        Florida, United States
                      </p>
                      <p className="text-sm text-muted">
                        Serving healthcare providers nationwide
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-border bg-white">
                    <p className="text-xs text-muted text-center">
                      Remote-first company with nationwide coverage
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal direction="right">
                <Card
                  hover={false}
                  padding="lg"
                  className="shadow-xl shadow-primary/5 border-t-4 border-t-primary"
                >
                  {submitted ? (
                    <div className="text-center py-16">
                      <div className="w-20 h-20 rounded-full bg-green/10 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="h-10 w-10 text-green" />
                      </div>
                      <h3 className="text-2xl font-bold text-charcoal mb-3">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-muted max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out. Our team will review your
                        message and get back to you within 24 hours.
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="mt-6 text-primary hover:text-primary-dark font-medium transition-colors inline-flex items-center gap-2"
                      >
                        Send another message
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold text-charcoal">
                          Send Us a Message
                        </h3>
                        <p className="text-sm text-muted mt-1">
                          Fill out the form below and we&apos;ll get back to you
                          shortly.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-semibold text-charcoal mb-1.5"
                          >
                            Full Name{" "}
                            <span className="text-primary">*</span>
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-gray-400"
                            placeholder="Dr. John Smith"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-charcoal mb-1.5"
                          >
                            Email <span className="text-primary">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-gray-400"
                            placeholder="john@practice.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-semibold text-charcoal mb-1.5"
                          >
                            Phone Number
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-gray-400"
                            placeholder="(555) 000-0000"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="practice"
                            className="block text-sm font-semibold text-charcoal mb-1.5"
                          >
                            Practice Name
                          </label>
                          <input
                            id="practice"
                            name="practice"
                            type="text"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-gray-400"
                            placeholder="Your Practice Name"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-sm font-semibold text-charcoal mb-1.5"
                        >
                          Subject <span className="text-primary">*</span>
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-charcoal"
                        >
                          <option value="">Select a topic</option>
                          <option value="billing">
                            Medical Billing Services
                          </option>
                          <option value="audit">Free Billing Audit</option>
                          <option value="credentialing">Credentialing</option>
                          <option value="web">Website Development</option>
                          <option value="marketing">Digital Marketing</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-semibold text-charcoal mb-1.5"
                        >
                          Message <span className="text-primary">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none placeholder:text-gray-400"
                          placeholder="Tell us about your practice and how we can help..."
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        fullWidth
                        icon={<Send className="h-5 w-5" />}
                        iconPosition="right"
                      >
                        Send Message
                      </Button>

                      <div className="flex items-center justify-center gap-2 pt-1">
                        <Shield className="h-4 w-4 text-green" />
                        <p className="text-xs text-muted">
                          Your information is protected by our HIPAA-compliant
                          privacy policy.
                        </p>
                      </div>
                    </form>
                  )}
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <section className="bg-linear-to-r from-navy via-navy-light to-navy py-16">
        <Container>
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Ready for a{" "}
                <span className="gradient-text-green">Free Billing Audit</span>
                ?
              </h2>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Discover how much revenue your practice could be recovering. Our
                experts will analyze your billing processes at no cost.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  variant="accent"
                  size="lg"
                  as="a"
                  href="tel:+18887919424"
                  icon={<Phone className="h-5 w-5" />}
                >
                  Call (888) 791-9424
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  as="a"
                  href="mailto:info@medstatshub.com"
                  className="border-white/30 text-white hover:bg-white/10 hover:text-white"
                  icon={<Mail className="h-5 w-5" />}
                >
                  Email Us
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
