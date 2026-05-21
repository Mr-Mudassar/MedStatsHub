export interface Testimonial {
  name: string;
  role: string;
  specialty: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Dr. Sarah Thompson",
    role: "Practice Owner",
    specialty: "Cardiology",
    quote:
      "Since partnering with MedStats Hub, our claims are processed faster, denials are minimal, and we finally have complete visibility into our cash flow. They truly transformed our revenue cycle.",
    rating: 5,
  },
  {
    name: "Dr. James Patel",
    role: "Orthopedic Surgeon",
    specialty: "Orthopedics",
    quote:
      "Their expertise in specialty-specific billing has increased our reimbursements significantly. The team understands the complexities of orthopedic coding like no one else we've worked with.",
    rating: 5,
  },
  {
    name: "Dr. Linda Gomez",
    role: "Clinical Director",
    specialty: "Mental Health",
    quote:
      "Behavioral health billing is incredibly complex, and MedStats Hub handles it effortlessly. Their proactive denial management has made a huge difference in our practice's financial health.",
    rating: 5,
  },
  {
    name: "Dr. Michael Brown",
    role: "Gastroenterologist",
    specialty: "Gastroenterology",
    quote:
      "They handle the complexities of endoscopy billing so we can focus entirely on patient care. Our collections have increased by 22% since we started working together.",
    rating: 5,
  },
  {
    name: "Dr. Emily Chen",
    role: "Multi-Specialty Clinic Director",
    specialty: "Multi-Specialty",
    quote:
      "Managing billing across multiple specialties was a nightmare before MedStats Hub. Their certified team not only reduces billing errors but also keeps us informed every step of the way.",
    rating: 5,
  },
  {
    name: "Dr. Robert Williams",
    role: "Practice Administrator",
    specialty: "Primary Care",
    quote:
      "The free billing audit opened our eyes to how much revenue we were leaving on the table. Within 90 days of onboarding, our collections improved by 18%. Highly recommended.",
    rating: 5,
  },
];
