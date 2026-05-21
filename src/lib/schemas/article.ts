export function generateArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: article.url,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    image: article.image,
    author: {
      "@type": "Organization",
      name: "MedStats Hub LLC",
      url: "https://medstatshub.com",
    },
    publisher: {
      "@type": "Organization",
      name: "MedStats Hub LLC",
      logo: {
        "@type": "ImageObject",
        url: "https://medstatshub.com/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.url,
    },
  };
}
