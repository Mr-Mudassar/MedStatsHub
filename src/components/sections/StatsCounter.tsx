"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/animations/CountUp";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const stats = [
  {
    value: 96,
    suffix: "%+",
    label: "First-Pass Clean Claim Rate",
    description: "Industry average is 80-85%",
    color: "text-green",
    bgColor: "bg-green/10",
  },
  {
    value: 20,
    suffix: "%",
    label: "Average Revenue Growth",
    description: "Within the first 6 months",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    value: 30,
    suffix: "",
    label: "Average Days in A/R",
    description: "vs 45-60 industry average",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    value: 40,
    suffix: "+",
    label: "Specialties Served",
    description: "Across the United States",
    color: "text-green",
    bgColor: "bg-green/10",
  },
];

export function StatsCounter() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image side */}
        <div className="relative min-h-[400px] lg:min-h-[600px]">
          <Image
            src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop"
            alt="Healthcare analytics dashboard"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy/70" />
          <div className="absolute inset-0 flex items-center justify-center p-10">
            <ScrollReveal>
              <div className="text-center text-white">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Results That Speak
                  <br />
                  <span className="text-primary">for Themselves</span>
                </h2>
                <p className="mt-4 text-white/60 max-w-md mx-auto">
                  Our performance metrics consistently outperform industry
                  benchmarks, delivering measurable results for every practice.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Stats side */}
        <div className="bg-light p-8 lg:p-16 flex items-center">
          <div className="grid grid-cols-2 gap-8 w-full">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.15}>
                <div className="relative">
                  <div className={`text-4xl sm:text-5xl font-bold ${stat.color} mb-2`}>
                    <CountUp
                      target={stat.value}
                      suffix={stat.suffix}
                      duration={2.5}
                    />
                  </div>
                  <div className="text-base font-semibold text-charcoal mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted">
                    {stat.description}
                  </div>
                  {/* Decorative line */}
                  <div className={`w-12 h-1 rounded-full ${stat.bgColor} mt-4`} />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
