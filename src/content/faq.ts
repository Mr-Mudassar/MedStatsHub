export interface FAQ {
  question: string;
  answer: string;
  category: "general" | "billing" | "pricing" | "process" | "compliance";
}

export const faqs: FAQ[] = [
  {
    question: "What is medical billing and why is it important?",
    answer:
      "Medical billing is the process of submitting and following up on claims with health insurance companies to receive payment for services rendered by healthcare providers. Accurate billing ensures providers are fairly compensated, reduces claim denials, and maintains healthy cash flow for medical practices.",
    category: "general",
  },
  {
    question: "How much does outsourcing medical billing cost?",
    answer:
      "Outsourced medical billing typically costs between 4% and 10% of monthly collections, depending on practice size, specialty, and volume. This is often significantly less than maintaining an in-house billing department when you factor in salaries, benefits, software, and training costs.",
    category: "pricing",
  },
  {
    question: "What is your first-pass claim acceptance rate?",
    answer:
      "Our first-pass claim acceptance rate consistently exceeds 96%, compared to the industry average of 80-85%. This means faster reimbursements and significantly fewer denials for your practice.",
    category: "billing",
  },
  {
    question: "How long does the onboarding process take?",
    answer:
      "Typical onboarding takes 2-4 weeks. During this period, we set up system integrations with your EHR/PMS, configure payer enrollments, and train on your specific workflows. There is zero downtime during the transition, ensuring your revenue cycle continues uninterrupted.",
    category: "process",
  },
  {
    question: "What specialties do you provide billing for?",
    answer:
      "We provide medical billing services for over 40 specialties including cardiology, orthopedics, mental health, primary care, nephrology, OB/GYN, pediatrics, dermatology, gastroenterology, urgent care, and many more. Our certified coders are trained across multiple specialty coding systems.",
    category: "general",
  },
  {
    question: "Is my patient data secure with your service?",
    answer:
      "Absolutely. We maintain strict HIPAA compliance with encrypted data transmission, secure servers, regular security audits, and comprehensive Business Associate Agreements (BAAs). All team members undergo annual HIPAA training and background checks.",
    category: "compliance",
  },
  {
    question: "What EHR/EMR systems do you work with?",
    answer:
      "We integrate seamlessly with all major EHR/EMR systems including Epic, Cerner, Athenahealth, eClinicalWorks, DrChrono, Practice Fusion, Kareo, AdvancedMD, and many more. Our team has experience with both cloud-based and on-premise systems.",
    category: "process",
  },
  {
    question: "How do you handle claim denials?",
    answer:
      "Our denial management program includes immediate identification of denied claims, root cause analysis, expert appeal preparation, and systematic prevention strategies. We maintain a 75-85% appeal success rate and continuously work to reduce your overall denial rate to under 4%.",
    category: "billing",
  },
  {
    question: "Can I see real-time reports on my practice's billing?",
    answer:
      "Yes, we provide 24/7 access to comprehensive reporting dashboards. You can view real-time data on claims submitted, payments received, denial rates, A/R aging, and other key performance metrics. We also provide monthly summary reports with trend analysis.",
    category: "process",
  },
  {
    question: "Do you offer a free billing audit?",
    answer:
      "Yes, we offer a complimentary billing assessment for new clients. Our team reviews a sample of your recent claims to identify coding errors, missed charges, underpayments, and other revenue opportunities. This no-obligation analysis helps you understand where your billing can be improved.",
    category: "pricing",
  },
  {
    question: "What makes MedStats Hub different from other billing companies?",
    answer:
      "We combine certified billing expertise with cutting-edge technology, transparent reporting, and a proactive approach to revenue optimization. Our 96%+ clean claim rate, dedicated account management, and specialty-specific coding knowledge set us apart from generic billing services.",
    category: "general",
  },
  {
    question: "How long does the credentialing process take?",
    answer:
      "Provider credentialing typically takes 60-120 days depending on the insurance payer. Some commercial payers process in 30-45 days, while Medicare and Medicaid may take up to 180 days. We expedite the process by submitting complete, accurate applications from the start.",
    category: "process",
  },
  {
    question: "Do you help with HIPAA compliance?",
    answer:
      "Yes, our services are fully HIPAA compliant, and we can help your practice maintain compliance through proper data handling, secure communication protocols, and regular compliance reviews. We sign Business Associate Agreements (BAAs) with all clients.",
    category: "compliance",
  },
  {
    question: "What happens if we want to switch back to in-house billing?",
    answer:
      "We make transitions seamless in both directions. If you decide to bring billing back in-house, we provide a smooth handoff including full documentation, training assistance, and a transition period to ensure no disruption to your revenue cycle.",
    category: "process",
  },
  {
    question: "Do you also offer website development and marketing services?",
    answer:
      "Yes! In addition to our core medical billing services, we offer healthcare website development, digital marketing, SEO, social media management, and reputation management specifically tailored for healthcare providers. We understand the unique needs and regulations of healthcare marketing.",
    category: "general",
  },
];

export function getFAQsByCategory(category: FAQ["category"]): FAQ[] {
  return faqs.filter((f) => f.category === category);
}
