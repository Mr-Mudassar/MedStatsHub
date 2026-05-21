"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Shield,
  Clock,
  DollarSign,
  Check,
  Sparkles,
  Building2,
  FileText,
  User,
} from "lucide-react";

const steps = [
  {
    title: "Practice Info",
    description: "Tell us about your practice",
    icon: Building2,
  },
  {
    title: "Billing Details",
    description: "Current billing setup",
    icon: FileText,
  },
  {
    title: "Contact Info",
    description: "How to reach you",
    icon: User,
  },
];

const benefits = [
  {
    icon: Shield,
    title: "Free no-obligation billing audit",
    description: "Zero risk, zero commitment required",
  },
  {
    icon: Clock,
    title: "Results within 48 hours",
    description: "Fast turnaround on your custom report",
  },
  {
    icon: DollarSign,
    title: "Identify up to 15% missed revenue",
    description: "Uncover hidden billing opportunities",
  },
  {
    icon: CheckCircle,
    title: "HIPAA-compliant process",
    description: "Your data is fully protected",
  },
];

export default function FreeConsultationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  function handleNext() {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  }

  function handleBack() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          {
            name: "Free Consultation",
            url: "https://medstatshub.com/free-consultation",
          },
        ])}
      />

      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-navy via-navy-light to-navy py-16 lg:py-24 overflow-hidden">
        {/* Subtle decorative line accents */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        <Container className="relative">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12">
            {/* Left side - 60% */}
            <div className="lg:w-[60%] text-left">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/15 text-white text-sm font-medium mb-6 backdrop-blur-sm">
                <Sparkles className="h-4 w-4 text-green" />
                Free Consultation
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Schedule Your{" "}
                <span className="gradient-text">Free Billing Audit</span>
              </h1>
              <p className="mt-5 text-lg lg:text-xl text-gray-300 max-w-xl leading-relaxed">
                Discover how much revenue your practice could be recovering. Our
                free billing audit identifies coding errors, missed charges, and
                optimization opportunities.
              </p>
              {/* Pulsing availability indicator */}
              <div className="mt-6 flex items-center gap-2.5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green" />
                </span>
                <span className="text-sm font-medium text-gray-300">
                  Free Consultation Available Now
                </span>
              </div>
            </div>

            {/* Right side - 40% trust signal mini-cards */}
            <div className="lg:w-[40%] mt-8 lg:mt-0 flex flex-col gap-3">
              <div className="flex items-center gap-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md px-5 py-4">
                <div className="w-10 h-10 rounded-lg bg-green/15 flex items-center justify-center shrink-0">
                  <Shield className="h-5 w-5 text-green" />
                </div>
                <span className="text-white font-medium text-sm lg:text-base">
                  Free, No-Obligation Audit
                </span>
              </div>
              <div className="flex items-center gap-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md px-5 py-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <span className="text-white font-medium text-sm lg:text-base">
                  Results in 48 Hours
                </span>
              </div>
              <div className="flex items-center gap-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md px-5 py-4">
                <div className="w-10 h-10 rounded-lg bg-green/15 flex items-center justify-center shrink-0">
                  <DollarSign className="h-5 w-5 text-green" />
                </div>
                <span className="text-white font-medium text-sm lg:text-base">
                  15% Revenue Recovery
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Form Section */}
      <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Benefits Sidebar */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="lg:sticky lg:top-32 space-y-8">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-charcoal">
                    What You&apos;ll{" "}
                    <span className="text-primary">Get</span>
                  </h2>
                  <p className="mt-2 text-muted">
                    Everything included with your free consultation
                  </p>
                </div>

                <div className="space-y-5">
                  {benefits.map((benefit) => {
                    const Icon = benefit.icon;
                    return (
                      <div
                        key={benefit.title}
                        className="flex items-start gap-4 group"
                      >
                        <div className="w-11 h-11 rounded-xl bg-green/10 flex items-center justify-center shrink-0 group-hover:bg-green/20 transition-colors duration-300">
                          <Check className="h-5 w-5 text-green" />
                        </div>
                        <div>
                          <p className="font-semibold text-charcoal">
                            {benefit.title}
                          </p>
                          <p className="text-sm text-muted mt-0.5">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Testimonial Card */}
                <div className="relative rounded-2xl bg-white p-6 border border-border shadow-sm">
                  <div className="absolute -top-3 left-6 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    Testimonial
                  </div>
                  <p className="text-muted leading-relaxed text-sm mt-2">
                    &ldquo;The free billing audit opened our eyes to how much
                    revenue we were leaving on the table. Within 90 days, our
                    collections improved by 18%.&rdquo;
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-navy flex items-center justify-center text-white font-bold text-sm">
                      RW
                    </div>
                    <div>
                      <p className="font-semibold text-charcoal text-sm">
                        Dr. Robert Williams
                      </p>
                      <p className="text-xs text-muted">Primary Care</p>
                    </div>
                  </div>
                </div>

                {/* Trust badges */}
                <div className="flex items-center gap-4 text-xs text-muted">
                  <div className="flex items-center gap-1.5">
                    <Shield className="h-4 w-4 text-green" />
                    <span>HIPAA Compliant</span>
                  </div>
                  <div className="w-px h-4 bg-border" />
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-green" />
                    <span>100% Secure</span>
                  </div>
                  <div className="w-px h-4 bg-border" />
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-green" />
                    <span>24hr Response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Multi-Step Form */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="rounded-2xl bg-white border border-border shadow-lg shadow-primary/5 overflow-hidden">
                {submitted ? (
                  <div className="text-center py-16 px-8">
                    <div className="w-20 h-20 rounded-full bg-green/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="h-10 w-10 text-green" />
                    </div>
                    <h3 className="text-2xl font-bold text-charcoal mb-3">
                      Request Received!
                    </h3>
                    <p className="text-muted max-w-md mx-auto leading-relaxed">
                      Thank you! Our team will review your information and
                      contact you within 24 hours to schedule your free
                      consultation and billing audit.
                    </p>
                    <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green/10 text-green text-sm font-medium">
                      <CheckCircle className="h-4 w-4" />
                      We&apos;ll be in touch soon
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Step Indicator Bar */}
                    <div className="bg-gray-50 border-b border-border px-6 sm:px-8 py-5">
                      <div className="flex items-center justify-between">
                        {steps.map((step, index) => {
                          const StepIcon = step.icon;
                          const isCompleted = index < currentStep;
                          const isCurrent = index === currentStep;
                          const isUpcoming = index > currentStep;

                          return (
                            <div
                              key={step.title}
                              className="flex items-center flex-1 last:flex-none"
                            >
                              <div className="flex items-center gap-3">
                                {/* Step circle */}
                                <div
                                  className={`relative w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                                    isCompleted
                                      ? "bg-green text-white shadow-md shadow-green/25"
                                      : isCurrent
                                        ? "bg-primary text-white shadow-md shadow-primary/25 ring-4 ring-primary/15"
                                        : "bg-gray-200 text-gray-400"
                                  }`}
                                >
                                  {isCompleted ? (
                                    <Check className="h-5 w-5" />
                                  ) : (
                                    <StepIcon className="h-4 w-4" />
                                  )}
                                </div>
                                {/* Step label */}
                                <div className="hidden sm:block">
                                  <p
                                    className={`text-sm font-semibold transition-colors duration-300 ${
                                      isCompleted
                                        ? "text-green"
                                        : isCurrent
                                          ? "text-charcoal"
                                          : "text-gray-400"
                                    }`}
                                  >
                                    {step.title}
                                  </p>
                                  <p
                                    className={`text-xs transition-colors duration-300 ${
                                      isUpcoming
                                        ? "text-gray-300"
                                        : "text-muted"
                                    }`}
                                  >
                                    {step.description}
                                  </p>
                                </div>
                              </div>

                              {/* Connector line */}
                              {index < steps.length - 1 && (
                                <div className="flex-1 mx-3 sm:mx-4">
                                  <div className="h-0.5 w-full rounded-full bg-gray-200 overflow-hidden">
                                    <div
                                      className={`h-full rounded-full transition-all duration-500 ease-out ${
                                        index < currentStep
                                          ? "w-full bg-green"
                                          : "w-0 bg-primary"
                                      }`}
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Progress text */}
                      <p className="text-xs text-muted mt-3">
                        Step {currentStep + 1} of {steps.length}
                      </p>
                    </div>

                    {/* Form Body */}
                    <form onSubmit={handleSubmit} className="p-6 sm:p-8">
                      {/* Step Title */}
                      <div className="mb-6">
                        <h3 className="text-lg font-bold text-charcoal">
                          {steps[currentStep].title}
                        </h3>
                        <p className="text-sm text-muted mt-1">
                          {steps[currentStep].description}
                        </p>
                      </div>

                      {/* Step 1: Practice Info */}
                      {currentStep === 0 && (
                        <div className="space-y-5">
                          <div>
                            <label
                              htmlFor="practiceName"
                              className="block text-sm font-semibold text-charcoal mb-2"
                            >
                              Practice Name{" "}
                              <span className="text-primary">*</span>
                            </label>
                            <input
                              id="practiceName"
                              type="text"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400"
                              placeholder="Your Practice Name"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="specialty"
                              className="block text-sm font-semibold text-charcoal mb-2"
                            >
                              Primary Specialty{" "}
                              <span className="text-primary">*</span>
                            </label>
                            <select
                              id="specialty"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-charcoal"
                            >
                              <option value="">Select specialty</option>
                              <option value="cardiology">Cardiology</option>
                              <option value="mental-health">
                                Mental Health
                              </option>
                              <option value="orthopedics">Orthopedics</option>
                              <option value="primary-care">Primary Care</option>
                              <option value="dermatology">Dermatology</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                          <div>
                            <label
                              htmlFor="providers"
                              className="block text-sm font-semibold text-charcoal mb-2"
                            >
                              Number of Providers{" "}
                              <span className="text-primary">*</span>
                            </label>
                            <select
                              id="providers"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-charcoal"
                            >
                              <option value="">Select range</option>
                              <option value="1">Solo Provider</option>
                              <option value="2-5">2-5 Providers</option>
                              <option value="6-10">6-10 Providers</option>
                              <option value="11+">11+ Providers</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Step 2: Billing Details */}
                      {currentStep === 1 && (
                        <div className="space-y-5">
                          <div>
                            <label
                              htmlFor="currentBilling"
                              className="block text-sm font-semibold text-charcoal mb-2"
                            >
                              Current Billing Setup{" "}
                              <span className="text-primary">*</span>
                            </label>
                            <select
                              id="currentBilling"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-charcoal"
                            >
                              <option value="">Select current setup</option>
                              <option value="in-house">
                                In-House Billing Staff
                              </option>
                              <option value="outsourced">
                                Currently Outsourced
                              </option>
                              <option value="hybrid">Hybrid (Both)</option>
                              <option value="new">
                                New Practice / No Billing
                              </option>
                            </select>
                          </div>
                          <div>
                            <label
                              htmlFor="ehr"
                              className="block text-sm font-semibold text-charcoal mb-2"
                            >
                              EHR/EMR System
                            </label>
                            <input
                              id="ehr"
                              type="text"
                              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400"
                              placeholder="e.g., Epic, Athena, eClinicalWorks"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="challenges"
                              className="block text-sm font-semibold text-charcoal mb-2"
                            >
                              Main Billing Challenges
                            </label>
                            <textarea
                              id="challenges"
                              rows={3}
                              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none placeholder:text-gray-400"
                              placeholder="Tell us about your biggest billing pain points..."
                            />
                          </div>
                        </div>
                      )}

                      {/* Step 3: Contact Info */}
                      {currentStep === 2 && (
                        <div className="space-y-5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <label
                                htmlFor="contactName"
                                className="block text-sm font-semibold text-charcoal mb-2"
                              >
                                Your Name{" "}
                                <span className="text-primary">*</span>
                              </label>
                              <input
                                id="contactName"
                                type="text"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400"
                                placeholder="Dr. John Smith"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="contactEmail"
                                className="block text-sm font-semibold text-charcoal mb-2"
                              >
                                Email{" "}
                                <span className="text-primary">*</span>
                              </label>
                              <input
                                id="contactEmail"
                                type="email"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400"
                                placeholder="john@practice.com"
                              />
                            </div>
                          </div>
                          <div>
                            <label
                              htmlFor="contactPhone"
                              className="block text-sm font-semibold text-charcoal mb-2"
                            >
                              Phone Number{" "}
                              <span className="text-primary">*</span>
                            </label>
                            <input
                              id="contactPhone"
                              type="tel"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400"
                              placeholder="(555) 000-0000"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="preferredTime"
                              className="block text-sm font-semibold text-charcoal mb-2"
                            >
                              Preferred Contact Time
                            </label>
                            <select
                              id="preferredTime"
                              className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-charcoal"
                            >
                              <option value="">No preference</option>
                              <option value="morning">
                                Morning (8AM - 12PM)
                              </option>
                              <option value="afternoon">
                                Afternoon (12PM - 5PM)
                              </option>
                              <option value="evening">
                                Evening (5PM - 7PM)
                              </option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Navigation Buttons */}
                      <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                        {currentStep > 0 ? (
                          <Button
                            type="button"
                            variant="ghost"
                            onClick={handleBack}
                            icon={<ArrowLeft className="h-4 w-4" />}
                          >
                            Back
                          </Button>
                        ) : (
                          <div />
                        )}
                        {currentStep < steps.length - 1 ? (
                          <Button
                            type="button"
                            onClick={handleNext}
                            icon={<ArrowRight className="h-4 w-4" />}
                            iconPosition="right"
                          >
                            Continue
                          </Button>
                        ) : (
                          <Button
                            type="submit"
                            variant="accent"
                            icon={<CheckCircle className="h-4 w-4" />}
                            iconPosition="right"
                          >
                            Submit Request
                          </Button>
                        )}
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
