export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://medstatshub.com/#organization",
    name: "MedStats Hub LLC",
    url: "https://medstatshub.com",
    logo: {
      "@type": "ImageObject",
      url: "https://medstatshub.com/logo.png",
      width: 250,
      height: 60,
    },
    description:
      "Professional medical billing, coding, and revenue cycle management services for healthcare providers across the United States.",
    address: {
      "@type": "PostalAddress",
      addressRegion: "FL",
      addressCountry: "US",
    },
    telephone: "+1-888-791-9424",
    email: "info@medstatshub.com",
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    sameAs: [
      "https://www.linkedin.com/company/medstatshub",
      "https://www.facebook.com/medstatshub",
      "https://www.instagram.com/medstatshub",
    ],
  };
}
