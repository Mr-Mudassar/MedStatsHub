"use client";

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";

const featuredServices = services.slice(0, 6);

export function ServicesOverview() {
  return (
    <section className="section-padding bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <ScrollReveal direction="left">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
              Comprehensive Medical Billing{" "}
              <span className="text-primary">Solutions</span>
            </h2>
            <p className="mt-4 text-lg text-muted leading-relaxed max-w-lg">
              From claim submission to denial management, we handle every aspect
              of your revenue cycle so you can focus on patient care.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 mt-6 text-primary font-semibold hover:gap-3 transition-all"
            >
              View All Services <ArrowRight className="h-5 w-5" />
            </Link>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=400&fit=crop"
                alt="Medical billing team at work"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/40 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <div className="text-3xl font-bold">11+</div>
                <div className="text-sm text-white/80">Specialized Services</div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.slug}>
                <Link href={`/services/${service.slug}`} className="group block">
                  <div className="relative p-6 rounded-2xl border border-border bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full overflow-hidden">
                    {/* Number watermark */}
                    <span className="absolute top-3 right-4 text-6xl font-bold text-light select-none">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-lg font-bold text-charcoal mb-2 group-hover:text-primary transition-colors">
                        {service.shortTitle}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <span className="inline-flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                        Learn More <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
