"use client";

import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { motion } from "motion/react";
import {
  Award,
  ShieldCheck,
  BarChart3,
  HeadphonesIcon,
  Zap,
  Lock,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Certified Experts",
    description:
      "CPC, CCS, and CMRS certified professionals with years of specialty-specific experience.",
    accent: "primary",
  },
  {
    icon: ShieldCheck,
    title: "HIPAA Compliant",
    description:
      "Fully compliant systems with encrypted data, regular audits, and comprehensive BAA agreements.",
    accent: "green",
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    description:
      "24/7 access to real-time dashboards with detailed KPIs, denial trends, and financial analytics.",
    accent: "primary",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description:
      "Every client gets a dedicated account manager as their single point of contact.",
    accent: "green",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description:
      "Claims submitted within 24 hours with proactive follow-up on outstanding balances.",
    accent: "primary",
  },
  {
    icon: Lock,
    title: "Data Security",
    description:
      "Enterprise-grade security with encrypted transmission and regular penetration testing.",
    accent: "green",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-green/5 rounded-full blur-3xl" />

      <Container className="relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-primary text-sm font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              The MedStats Hub{" "}
              <span className="text-primary">Difference</span>
            </h2>
            <p className="mt-4 text-lg text-white/50 max-w-2xl mx-auto">
              We combine cutting-edge technology with certified expertise to
              deliver results that consistently outperform the industry.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isGreen = feature.accent === "green";
            return (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <motion.div
                  className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 h-full group"
                  whileHover={{ y: -4 }}
                >
                  <div className={`w-12 h-12 rounded-xl ${isGreen ? "bg-green/15" : "bg-primary/15"} flex items-center justify-center mb-4`}>
                    <Icon className={`h-6 w-6 ${isGreen ? "text-green" : "text-primary"}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  {/* Bottom accent line */}
                  <div className={`absolute bottom-0 left-6 right-6 h-0.5 ${isGreen ? "bg-green/30" : "bg-primary/30"} rounded-full opacity-0 group-hover:opacity-100 transition-opacity`} />
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
