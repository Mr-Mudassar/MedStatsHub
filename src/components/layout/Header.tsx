"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  FileText,
  Code,
  TrendingUp,
  ShieldAlert,
  BadgeCheck,
  ClipboardCheck,
  DollarSign,
  Search,
  Globe,
  Megaphone,
  Monitor,
  ArrowRight,
} from "lucide-react";

const serviceLinks = [
  { title: "Medical Billing", href: "/services/medical-billing", icon: FileText, desc: "End-to-end claim management" },
  { title: "Medical Coding", href: "/services/medical-coding", icon: Code, desc: "Accurate CPT & ICD-10 coding" },
  { title: "Revenue Cycle Management", href: "/services/revenue-cycle-management", icon: TrendingUp, desc: "Optimize your full revenue cycle" },
  { title: "Denial Management", href: "/services/denial-management", icon: ShieldAlert, desc: "Reduce & resolve denied claims" },
  { title: "Provider Credentialing", href: "/services/provider-credentialing", icon: BadgeCheck, desc: "Fast payer enrollment" },
  { title: "Eligibility Verification", href: "/services/eligibility-verification", icon: ClipboardCheck, desc: "Real-time insurance checks" },
  { title: "A/R Management", href: "/services/accounts-receivable-management", icon: DollarSign, desc: "Accelerate collections" },
  { title: "Billing Audit", href: "/services/medical-billing-audit", icon: Search, desc: "Identify revenue leaks" },
  { title: "Website Development", href: "/services/website-development", icon: Globe, desc: "Healthcare web solutions" },
  { title: "Digital Marketing", href: "/services/digital-marketing", icon: Megaphone, desc: "Grow your practice online" },
  { title: "IT Support", href: "/services/healthcare-it-support", icon: Monitor, desc: "HIPAA-compliant IT services" },
];

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services", hasDropdown: true },
  { title: "Specialties", href: "/specialties" },
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blog" },
  { title: "FAQ", href: "/faq" },
  { title: "Contact", href: "/contact" },
];

export function Header() {
  const { isScrolled } = useScrollPosition();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-navy text-white text-sm py-2.5 hidden md:block">
        <Container className="flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a
              href="tel:+18887919424"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              (888) 791-9424
            </a>
            <a
              href="mailto:info@medstatshub.com"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              info@medstatshub.com
            </a>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <span className="w-2 h-2 rounded-full bg-green animate-pulse-dot" />
            HIPAA Compliant | Certified Medical Billers
          </div>
        </Container>
      </div>

      {/* Main Header */}
      <motion.header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5 py-1"
            : "bg-white py-0"
        )}
      >
        <Container className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/medstatshub.png"
              alt="MedStats Hub"
              width={180}
              height={48}
              className="h-10 lg:h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div
                key={link.title}
                className="relative"
                onMouseEnter={() =>
                  link.hasDropdown && setIsServicesOpen(true)
                }
                onMouseLeave={() =>
                  link.hasDropdown && setIsServicesOpen(false)
                }
              >
                <Link
                  href={link.href}
                  className="px-3.5 py-2 text-sm font-medium text-charcoal/80 hover:text-primary transition-colors rounded-lg hover:bg-primary/5 inline-flex items-center gap-1"
                >
                  {link.title}
                  {link.hasDropdown && (
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        isServicesOpen && "rotate-180"
                      )}
                    />
                  )}
                </Link>

                {/* Services Mega Menu */}
                {link.hasDropdown && (
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 w-[680px] bg-white rounded-2xl shadow-2xl shadow-navy/10 border border-border p-6 mt-2"
                      >
                        <div className="grid grid-cols-2 gap-1">
                          {serviceLinks.map((service) => {
                            const Icon = service.icon;
                            return (
                              <Link
                                key={service.href}
                                href={service.href}
                                className="flex items-start gap-3 p-3 rounded-xl hover:bg-light transition-colors group"
                                onClick={() => setIsServicesOpen(false)}
                              >
                                <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shrink-0 mt-0.5">
                                  <Icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                                </div>
                                <div>
                                  <span className="text-sm font-semibold text-charcoal group-hover:text-primary transition-colors block">
                                    {service.title}
                                  </span>
                                  <span className="text-xs text-muted leading-tight">
                                    {service.desc}
                                  </span>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                          <Link
                            href="/services"
                            className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors inline-flex items-center gap-1"
                            onClick={() => setIsServicesOpen(false)}
                          >
                            View All Services <ArrowRight className="h-4 w-4" />
                          </Link>
                          <Link
                            href="/free-consultation"
                            className="text-sm font-medium text-navy bg-primary/10 px-4 py-2 rounded-lg hover:bg-primary/20 transition-colors"
                            onClick={() => setIsServicesOpen(false)}
                          >
                            Free Consultation
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Button
              as="a"
              href="/free-consultation"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Free Consultation
            </Button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-light transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </Container>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden border-t border-border bg-white overflow-hidden"
            >
              <Container className="py-4">
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <div key={link.title}>
                      <Link
                        href={link.href}
                        className="block px-4 py-3 text-base font-medium text-charcoal hover:text-primary hover:bg-primary/5 rounded-xl transition-colors"
                        onClick={() => {
                          if (!link.hasDropdown) setIsMobileMenuOpen(false);
                        }}
                      >
                        {link.title}
                      </Link>
                      {link.hasDropdown && (
                        <div className="ml-4 space-y-1 mt-1">
                          {serviceLinks.slice(0, 8).map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              className="block px-4 py-2 text-sm text-muted hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {service.title}
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            className="block px-4 py-2 text-sm font-semibold text-primary"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            View All →
                          </Link>
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
                <div className="mt-4 pt-4 border-t border-border flex flex-col gap-3">
                  <a
                    href="tel:+18887919424"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-muted"
                  >
                    <Phone className="h-4 w-4" />
                    (888) 791-9424
                  </a>
                  <Button
                    as="a"
                    href="/free-consultation"
                    fullWidth
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Free Consultation
                  </Button>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
