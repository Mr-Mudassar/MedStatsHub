"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ArrowRight, Phone, CheckCircle } from "lucide-react";

const benefits = [
  "Free billing audit included",
  "No long-term contracts required",
  "Dedicated account manager",
  "HIPAA compliant processes",
];

export function CTASection() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image side */}
        <div className="relative min-h-[400px] hidden lg:block">
          <Image
            src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&h=600&fit=crop"
            alt="Medical team collaborating"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy/90" />
        </div>

        {/* Content side */}
        <div className="bg-navy py-16 lg:py-20 px-8 lg:px-16 flex items-center relative">
          <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green/5 rounded-full blur-3xl" />

          <ScrollReveal className="relative z-10 w-full">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Ready to Maximize Your{" "}
              <span className="text-primary">Practice Revenue?</span>
            </h2>
            <p className="mt-4 text-lg text-white/50">
              Join hundreds of healthcare providers who trust MedStats Hub to
              optimize their billing and revenue cycle.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-8">
              {benefits.map((benefit) => (
                <span
                  key={benefit}
                  className="flex items-center gap-2 text-sm text-white/60"
                >
                  <CheckCircle className="h-4 w-4 text-green shrink-0" />
                  {benefit}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button
                as="a"
                href="/free-consultation"
                size="lg"
                icon={<ArrowRight className="h-5 w-5" />}
                iconPosition="right"
              >
                Schedule Free Consultation
              </Button>
              <Button
                as="a"
                href="tel:+18887919424"
                variant="outline"
                size="lg"
                icon={<Phone className="h-4 w-4" />}
                className="border-white/20 text-white hover:bg-white/10 hover:text-white"
              >
                Call (888) 791-9424
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
