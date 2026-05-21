"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TypeWriter } from "@/components/animations/TypeWriter";
import { CountUp } from "@/components/animations/CountUp";
import { motion } from "motion/react";
import {
  ArrowRight,
  Phone,
  TrendingUp,
  CheckCircle,
  FileCheck,
  DollarSign,
} from "lucide-react";

const stats = [
  { value: 96, suffix: "%+", label: "Clean Claim Rate" },
  { value: 40, suffix: "+", label: "Specialties" },
  { value: 500, suffix: "+", label: "Providers" },
  { value: 30, suffix: " Days", label: "Avg A/R" },
];

const barHeights = [35, 50, 42, 65, 55, 75, 70, 85, 80, 92, 84, 90];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy min-h-[92vh] flex items-center">
      {/* Clean radial gradient — no blur blobs */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(1,133,253,0.12),transparent)]" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse_at_100%_100%,rgba(68,161,16,0.04),transparent)]" />

      <Container className="relative z-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ── Left: Content ── */}
          <div>
            {/* Social proof — avatar stack */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="flex -space-x-2.5">
                {[
                  { initials: "S", from: "from-primary", to: "to-navy-light" },
                  { initials: "M", from: "from-green", to: "to-green-dark" },
                  { initials: "R", from: "from-navy-light", to: "to-primary" },
                  { initials: "K", from: "from-primary-dark", to: "to-navy" },
                ].map((doc, i) => (
                  <div
                    key={doc.initials}
                    className={`w-8 h-8 rounded-full border-2 border-navy bg-gradient-to-br ${doc.from} ${doc.to} flex items-center justify-center text-[10px] font-bold text-white`}
                    style={{ zIndex: 4 - i }}
                  >
                    {doc.initials}
                  </div>
                ))}
              </div>
              <span className="text-sm text-white/40">
                Trusted by{" "}
                <strong className="text-white/70">500+</strong> providers
                nationwide
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold text-white leading-[1.08] tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              We help doctors
              <br />
              <span className="text-primary">get paid faster.</span>
            </motion.h1>

            {/* Description with TypeWriter */}
            <motion.p
              className="mt-5 text-lg text-white/40 max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
            >
              Expert{" "}
              <TypeWriter
                words={[
                  "Medical Billing",
                  "Revenue Cycle Management",
                  "Denial Management",
                  "Medical Coding",
                ]}
                className="text-white/70 font-medium"
              />
              <br />
              that actually delivers — 96% clean claim rates, 30-day A/R, and
              full HIPAA compliance.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button
                as="a"
                href="/free-consultation"
                size="lg"
                icon={<ArrowRight className="h-5 w-5" />}
                iconPosition="right"
              >
                Get Free Billing Audit
              </Button>
              <Button
                as="a"
                href="tel:+18887919424"
                variant="ghost"
                size="lg"
                icon={<Phone className="h-4 w-4" />}
                className="text-white/50 hover:text-white hover:bg-white/5"
              >
                (888) 791-9424
              </Button>
            </motion.div>
          </div>

          {/* ── Right: Dashboard mockup ── */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            {/* Notification badge */}
            <motion.div
              className="absolute -top-3 -right-3 z-20 bg-white rounded-xl shadow-xl shadow-black/20 px-4 py-2.5 flex items-center gap-2.5"
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green" />
              </span>
              <span className="text-xs font-semibold text-charcoal">
                3 claims approved today
              </span>
            </motion.div>

            {/* Dashboard card */}
            <div className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 space-y-5">
              {/* Revenue header */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-white/25 uppercase tracking-widest font-medium">
                    Monthly Collections
                  </p>
                  <p className="text-3xl font-bold text-white mt-1 tracking-tight">
                    $128,450
                  </p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green/10 border border-green/20">
                  <TrendingUp className="h-3.5 w-3.5 text-green" />
                  <span className="text-xs font-bold text-green">+18.2%</span>
                </div>
              </div>

              {/* Bar chart */}
              <div className="flex items-end gap-1.5 h-20 px-1">
                {barHeights.map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-sm"
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{
                      duration: 0.5,
                      delay: 0.5 + i * 0.04,
                      ease: "easeOut",
                    }}
                    style={{
                      background:
                        i >= 10
                          ? "var(--brand-blue)"
                          : i >= 8
                            ? "rgba(1,133,253,0.5)"
                            : "rgba(1,133,253,0.15)",
                    }}
                  />
                ))}
              </div>

              {/* Divider */}
              <div className="h-px bg-white/[0.06]" />

              {/* Claim rows */}
              <div className="space-y-2">
                {[
                  {
                    id: "#4821",
                    specialty: "Cardiology",
                    amount: "$2,450",
                    status: "Paid",
                    statusColor: "green",
                    icon: CheckCircle,
                  },
                  {
                    id: "#4822",
                    specialty: "Orthopedics",
                    amount: "$1,875",
                    status: "Processing",
                    statusColor: "primary",
                    icon: FileCheck,
                  },
                  {
                    id: "#4820",
                    specialty: "Mental Health",
                    amount: "$980",
                    status: "Paid",
                    statusColor: "green",
                    icon: DollarSign,
                  },
                ].map((claim) => {
                  const Icon = claim.icon;
                  return (
                    <div
                      key={claim.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-lg bg-${claim.statusColor}/10 flex items-center justify-center`}
                        >
                          <Icon
                            className={`h-4 w-4 text-${claim.statusColor}`}
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white/70">
                            Claim {claim.id}
                          </p>
                          <p className="text-[11px] text-white/25">
                            {claim.specialty} — {claim.amount}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-semibold text-${claim.statusColor} px-2.5 py-1 rounded-full bg-${claim.statusColor}/10`}
                      >
                        {claim.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden border border-white/[0.06]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center py-5 px-4 ${i > 0 ? "border-l border-white/[0.06]" : ""}`}
            >
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                <CountUp
                  target={stat.value}
                  suffix={stat.suffix}
                  duration={2.5}
                />
              </div>
              <div className="mt-1 text-[11px] text-white/25 uppercase tracking-widest font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
