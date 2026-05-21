import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { generateBreadcrumbSchema } from "@/lib/schemas/breadcrumb";
import { generateArticleSchema } from "@/lib/schemas/article";
import { blogPosts, getBlogPostBySlug } from "@/content/blog/posts";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  PhoneCall,
  Sparkles,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `https://medstatshub.com/blog/${slug}`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      publishedTime: post.date,
      url: `https://medstatshub.com/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://medstatshub.com" },
          { name: "Blog", url: "https://medstatshub.com/blog" },
          {
            name: post.title,
            url: `https://medstatshub.com/blog/${slug}`,
          },
        ])}
      />
      <JsonLd
        data={generateArticleSchema({
          title: post.title,
          description: post.metaDescription,
          url: `https://medstatshub.com/blog/${slug}`,
          datePublished: post.date,
          dateModified: post.date,
          image: "https://medstatshub.com/og-image.png",
        })}
      />

      {/* Hero */}
      <section className="bg-linear-to-br from-navy via-navy-light to-navy py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-green rounded-full blur-3xl" />
        </div>
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
              <Link
                href="/"
                className="hover:text-primary transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <Link
                href="/blog"
                className="hover:text-primary transition-colors"
              >
                Blog
              </Link>
              <span>/</span>
              <span className="text-primary line-clamp-1">{post.title}</span>
            </nav>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="green">{post.category}</Badge>
              <span className="text-sm text-gray-300 flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="text-sm text-gray-300 flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {post.title}
            </h1>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Article Body */}
            <article className="lg:col-span-3">
              <div className="prose prose-lg max-w-none">
                {post.content.split("\n\n").map((paragraph, i) => {
                  if (paragraph.startsWith("## ")) {
                    return (
                      <h2
                        key={i}
                        className="text-2xl font-bold text-charcoal mt-8 mb-4"
                      >
                        {paragraph.replace("## ", "")}
                      </h2>
                    );
                  }
                  if (paragraph.startsWith("### ")) {
                    return (
                      <h3
                        key={i}
                        className="text-xl font-bold text-charcoal mt-6 mb-3"
                      >
                        {paragraph.replace("### ", "")}
                      </h3>
                    );
                  }
                  if (paragraph.startsWith("| ")) {
                    const rows = paragraph
                      .split("\n")
                      .filter((r) => r.trim());
                    const headers = rows[0]
                      ?.split("|")
                      .filter((c) => c.trim())
                      .map((c) => c.trim());
                    const dataRows = rows.slice(2);

                    return (
                      <div key={i} className="overflow-x-auto mb-6">
                        <table className="w-full text-sm border-collapse">
                          <thead>
                            <tr className="border-b-2 border-border">
                              {headers?.map((h, j) => (
                                <th
                                  key={j}
                                  className="text-left p-3 font-semibold text-charcoal"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {dataRows.map((row, j) => {
                              const cells = row
                                .split("|")
                                .filter((c) => c.trim())
                                .map((c) => c.trim());
                              return (
                                <tr
                                  key={j}
                                  className="border-b border-border"
                                >
                                  {cells.map((cell, k) => (
                                    <td
                                      key={k}
                                      className="p-3 text-muted"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    );
                  }
                  if (
                    paragraph.startsWith("- ") ||
                    paragraph.startsWith("1. ")
                  ) {
                    const items = paragraph
                      .split("\n")
                      .filter((l) => l.trim());
                    const isOrdered = paragraph.startsWith("1. ");
                    const ListTag = isOrdered ? "ol" : "ul";
                    return (
                      <ListTag
                        key={i}
                        className={`${isOrdered ? "list-decimal" : "list-disc"} pl-6 mb-4 space-y-2 text-muted`}
                      >
                        {items.map((item, j) => (
                          <li key={j}>
                            {item
                              .replace(/^[-\d]+[.)]\s*/, "")
                              .replace(/\*\*(.*?)\*\*/g, "$1")}
                          </li>
                        ))}
                      </ListTag>
                    );
                  }
                  if (paragraph.startsWith("- [ ]")) {
                    const items = paragraph
                      .split("\n")
                      .filter((l) => l.trim());
                    return (
                      <ul
                        key={i}
                        className="pl-6 mb-4 space-y-2 text-muted"
                      >
                        {items.map((item, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2"
                          >
                            <input
                              type="checkbox"
                              disabled
                              className="mt-1"
                            />
                            <span>
                              {item.replace(/^- \[ \] /, "")}
                            </span>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  if (paragraph.trim()) {
                    return (
                      <p
                        key={i}
                        className="text-muted leading-relaxed mb-4"
                        dangerouslySetInnerHTML={{
                          __html: paragraph.replace(
                            /\*\*(.*?)\*\*/g,
                            '<strong class="text-charcoal">$1</strong>'
                          ),
                        }}
                      />
                    );
                  }
                  return null;
                })}
              </div>

              {/* Back to blog */}
              <div className="mt-12 pt-8 border-t border-border">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Blog
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* CTA Card */}
              <ScrollReveal direction="right" delay={0.2}>
                <Card
                  hover={false}
                  className="bg-linear-to-br from-navy via-navy-light to-navy border-none text-white relative overflow-hidden"
                >
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary rounded-full blur-xl" />
                    <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-green rounded-full blur-xl" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-5 w-5 text-green" />
                      <h3 className="text-lg font-bold">Free Billing Audit</h3>
                    </div>
                    <p className="text-sm text-gray-300 mb-5">
                      Discover how much revenue your practice could be
                      recovering with our complimentary audit.
                    </p>
                    <Link
                      href="/free-consultation"
                      className="inline-flex items-center gap-2 bg-green text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-dark transition-colors w-full justify-center text-sm"
                    >
                      <PhoneCall className="h-4 w-4" />
                      Get Started
                    </Link>
                  </div>
                </Card>
              </ScrollReveal>

              {/* Related Articles */}
              <ScrollReveal direction="right" delay={0.3}>
                <Card hover={false}>
                  <h3 className="text-lg font-bold text-charcoal mb-4">
                    Related Articles
                  </h3>
                  <div className="space-y-4">
                    {relatedPosts.map((related) => (
                      <Link
                        key={related.slug}
                        href={`/blog/${related.slug}`}
                        className="block group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-1 h-full min-h-10 rounded-full bg-primary/20 group-hover:bg-primary transition-colors shrink-0" />
                          <div>
                            <h4 className="text-sm font-semibold text-charcoal group-hover:text-primary transition-colors line-clamp-2">
                              {related.title}
                            </h4>
                            <span className="text-xs text-muted mt-1 inline-block">
                              {related.readTime}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </Card>
              </ScrollReveal>
            </aside>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
