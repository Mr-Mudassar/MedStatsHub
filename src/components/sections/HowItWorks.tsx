"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { motion } from "motion/react";
import { PhoneCall, Settings, Rocket, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    number: "01",
    title: "Free Consultation",
    description:
      "Schedule a no-obligation consultation where we assess your current billing operations and identify revenue opportunities.",
    color: "primary",
  },
  {
    icon: Settings,
    number: "02",
    title: "Seamless Onboarding",
    description:
      "We integrate with your EHR/PMS, configure payer enrollments, and set up workflows — with zero downtime.",
    color: "navy",
  },
  {
    icon: Rocket,
    number: "03",
    title: "We Get to Work",
    description:
      "Our certified team begins processing claims, managing denials, and optimizing your revenue cycle from day one.",
    color: "green",
  },
  {
    icon: BarChart3,
    number: "04",
    title: "Track Results",
    description:
      "Monitor real-time performance through our dashboard. See your collections grow and denials shrink.",
    color: "primary",
  },
];

export function HowItWorks() {
  return (
    <section className="section-padding bg-light">
      <Container>
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
              Get Started in{" "}
              <span className="text-primary">4 Simple Steps</span>
            </h2>
            <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
              Our streamlined onboarding process gets your practice up and running
              quickly with zero disruption.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative max-w-5xl mx-auto">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-px bg-gradient-to-r from-primary/20 via-green/40 to-primary/20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <ScrollReveal key={step.title} delay={index * 0.15}>
                  <div className="text-center relative">
                    {/* Step circle */}
                    <div className="relative inline-flex mb-6">
                      <motion.div
                        className="w-[120px] h-[120px] rounded-full bg-white border-2 border-border flex items-center justify-center shadow-lg relative z-10"
                        whileHover={{ scale: 1.05, borderColor: "var(--brand-blue)" }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon className="h-10 w-10 text-primary" />
                      </motion.div>
                      <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center z-20 shadow-md">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-charcoal mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed max-w-[250px] mx-auto">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
