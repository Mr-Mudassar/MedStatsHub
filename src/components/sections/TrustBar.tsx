"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { motion } from "motion/react";

const partners = [
  { name: "Medicare", logo: "/images/partners/medicare.svg", width: 140 },
  { name: "Medicaid", logo: "/images/partners/medicaid.svg", width: 140 },
  {
    name: "Blue Cross Blue Shield",
    logo: "/images/partners/bcbs.svg",
    width: 170,
  },
  { name: "Aetna", logo: "/images/partners/aetna.svg", width: 130 },
  {
    name: "UnitedHealth",
    logo: "/images/partners/unitedhealth.svg",
    width: 180,
  },
  { name: "Cigna", logo: "/images/partners/cigna.svg", width: 130 },
  { name: "Humana", logo: "/images/partners/humana.svg", width: 140 },
  { name: "Tricare", logo: "/images/partners/tricare.svg", width: 150 },
  { name: "Anthem", logo: "/images/partners/anthem.svg", width: 150 },
  {
    name: "Kaiser Permanente",
    logo: "/images/partners/kaiser.svg",
    width: 180,
  },
];

export function TrustBar() {
  // Triple the list for seamless infinite scroll
  const allPartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-10 bg-white border-b border-border/50">
      <Container>
        <p className="text-center text-xs font-semibold text-muted/70 mb-8 uppercase tracking-[0.2em]">
          We Work With All Major Insurance Payers
        </p>
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-white to-transparent z-10" />

          <motion.div
            className="flex items-center gap-14"
            animate={{ x: [0, -1800] }}
            transition={{
              x: {
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            {allPartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="shrink-0 flex items-center justify-center h-12 opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={partner.width}
                  height={48}
                  className="h-10 w-auto object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
