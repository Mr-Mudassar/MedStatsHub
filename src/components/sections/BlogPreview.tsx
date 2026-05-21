"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { motion } from "motion/react";
import { ArrowRight, Calendar, Clock } from "lucide-react";

const previewPosts = [
  {
    slug: "medical-billing-outsourcing-guide",
    title: "The Complete Guide to Medical Billing Outsourcing",
    excerpt:
      "Everything you need to know about outsourcing your medical billing, from costs and benefits to choosing the right partner.",
    category: "Guide",
    date: "2025-05-15",
    readTime: "12 min read",
  },
  {
    slug: "common-claim-denials",
    title: "10 Most Common Reasons for Medical Claim Denials",
    excerpt:
      "Learn about the top reasons claims get denied and proven strategies to prevent them from happening.",
    category: "Billing Tips",
    date: "2025-05-10",
    readTime: "8 min read",
  },
  {
    slug: "medical-billing-vs-coding",
    title: "Medical Billing vs Medical Coding: What's the Difference?",
    excerpt:
      "Understanding the key differences between medical billing and medical coding and why both are essential.",
    category: "Education",
    date: "2025-05-05",
    readTime: "6 min read",
  },
];

export function BlogPreview() {
  return (
    <section className="section-padding bg-white">
      <Container>
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Blog
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
                Latest Insights &{" "}
                <span className="text-primary">Resources</span>
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all shrink-0"
            >
              View All Articles <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {previewPosts.map((post, index) => (
            <ScrollReveal key={post.slug} delay={index * 0.1}>
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <motion.div
                  className="h-full rounded-2xl border border-border bg-white p-6 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col"
                  whileHover={{ y: -4 }}
                >
                  {/* Category and date row */}
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="primary">{post.category}</Badge>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-charcoal mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                      Read <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </motion.div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
