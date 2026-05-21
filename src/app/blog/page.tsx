import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";
import { blogPosts } from "@/content/blog/posts";
import { ArrowRight, Calendar, Clock, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog - Medical Billing Insights & Resources",
  description:
    "Expert insights on medical billing, coding, revenue cycle management, and healthcare compliance. Stay informed with the latest industry tips and best practices.",
  alternates: { canonical: "https://medstatshub.com/blog" },
};

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          { name: "Blog", url: "https://medstatshub.com/blog" },
        ])}
      />

      {/* Hero */}
      <section className="bg-linear-to-br from-navy via-navy-light to-navy py-20 lg:py-28 relative overflow-hidden">
        {/* Subtle horizontal line pattern background */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.5) 39px, rgba(255,255,255,0.5) 40px)",
          }}
        />
        {/* Faint vertical accent line on left */}
        <div className="absolute left-8 lg:left-16 top-0 bottom-0 w-px bg-primary/20 hidden lg:block" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left column - text, left-aligned */}
            <div className="text-left">
              <Badge variant="green" className="mb-6">
                <BookOpen className="h-3.5 w-3.5 mr-1.5" />
                Blog
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Medical Billing{" "}
                <span className="gradient-text">Insights & Resources</span>
              </h1>
              <p className="mt-5 text-lg text-gray-300 max-w-xl">
                Expert tips, industry updates, and best practices to optimize
                your practice&apos;s revenue cycle and billing operations.
              </p>
              <div className="mt-8 flex items-center gap-3 text-sm text-gray-400">
                <span className="inline-block w-8 h-px bg-primary" />
                {blogPosts.length} articles and growing
              </div>
            </div>

            {/* Right column - latest post card (desktop only) */}
            <div className="hidden lg:flex justify-end">
              <Link
                href={`/blog/${blogPosts[0].slug}`}
                className="block w-full max-w-md group"
              >
                <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-7 transition-all duration-300 group-hover:border-primary/30 group-hover:bg-white/[0.07]">
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Latest Post
                  </span>

                  <h2 className="mt-4 text-xl font-bold text-white leading-snug group-hover:text-primary/90 transition-colors line-clamp-2">
                    {blogPosts[0].title}
                  </h2>

                  <p className="mt-3 text-sm text-gray-400 leading-relaxed line-clamp-2">
                    {blogPosts[0].excerpt}
                  </p>

                  <div className="mt-5 flex items-center gap-3 flex-wrap">
                    <Badge variant="green">{blogPosts[0].category}</Badge>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(blogPosts[0].date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {blogPosts[0].readTime}
                    </span>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                    Read Now <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </Container>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />
      </section>

      {/* Blog Grid */}
      <section className="section-padding bg-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {blogPosts.map((post, index) => (
              <ScrollReveal key={post.slug} delay={index * 0.1}>
                <Link href={`/blog/${post.slug}`} className="block h-full">
                  <Card className="h-full group cursor-pointer flex flex-col">
                    {/* Category & Date Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <Badge variant="green">{post.category}</Badge>
                      <span className="text-xs text-muted flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-lg font-bold text-charcoal mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-muted leading-relaxed mb-4 line-clamp-3 grow">
                      {post.excerpt}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                      <span className="text-xs text-muted flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                        Read More <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Card>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
