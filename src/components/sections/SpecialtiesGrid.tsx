"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { specialties } from "@/content/specialties";

export function SpecialtiesGrid() {
  return (
    <section className="section-padding bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left heading */}
          <div className="lg:col-span-2 lg:sticky lg:top-28">
            <ScrollReveal direction="left">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-green/10 text-green text-sm font-medium mb-4">
                Specialties
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
                Billing Expertise Across{" "}
                <span className="text-primary">40+ Specialties</span>
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Our certified coders have deep knowledge of specialty-specific
                coding requirements, payer rules, and compliance guidelines.
              </p>
              <Link
                href="/specialties"
                className="inline-flex items-center gap-2 mt-6 text-primary font-semibold hover:gap-3 transition-all"
              >
                View All Specialties <ArrowRight className="h-5 w-5" />
              </Link>
            </ScrollReveal>
          </div>

          {/* Right grid */}
          <div className="lg:col-span-3">
            <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {specialties.map((specialty) => {
                const Icon = specialty.icon;
                return (
                  <StaggerItem key={specialty.slug}>
                    <Link href={`/specialties/${specialty.slug}`}>
                      <motion.div
                        className="group flex flex-col items-center text-center p-5 rounded-2xl bg-light border border-transparent hover:border-primary/20 hover:bg-white hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                        whileHover={{ y: -2 }}
                      >
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                          <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                        </div>
                        <span className="text-sm font-semibold text-charcoal group-hover:text-primary transition-colors">
                          {specialty.shortTitle}
                        </span>
                      </motion.div>
                    </Link>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </Container>
    </section>
  );
}
