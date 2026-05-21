import {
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
} from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  icon: typeof FileText;
  features: string[];
  benefits: string[];
  faq: { question: string; answer: string }[];
  metaTitle: string;
  metaDescription: string;
  category?: "billing" | "digital";
}

export const services: Service[] = [
  {
    slug: "medical-billing",
    title: "Medical Billing Services",
    shortTitle: "Medical Billing",
    description:
      "End-to-end medical billing services including electronic claims submission, payment posting, and follow-up to maximize your revenue.",
    longDescription:
      "Our comprehensive medical billing services handle every aspect of your practice's billing needs. From charge entry and claim scrubbing to electronic submission and payment posting, we ensure your claims are processed accurately and efficiently. Our certified billers use advanced software to minimize errors and maximize reimbursements, allowing you to focus on patient care while we handle the financial complexities.",
    icon: FileText,
    features: [
      "Electronic claim submission to all major payers",
      "Real-time eligibility and benefits verification",
      "Payment posting and reconciliation",
      "Patient statement generation and follow-up",
      "Detailed monthly financial reporting",
      "HIPAA-compliant billing processes",
    ],
    benefits: [
      "Reduce claim denials by up to 60%",
      "Accelerate payment cycles by 30-45 days",
      "Increase practice revenue by 10-20%",
      "Eliminate billing staff overhead costs",
      "24/7 access to billing reports and dashboards",
    ],
    faq: [
      {
        question: "How does outsourced medical billing work?",
        answer:
          "We integrate with your existing EHR/PMS system to receive encounter data. Our team then handles charge entry, claim scrubbing, electronic submission, payment posting, denial management, and patient billing. You maintain full visibility through our reporting dashboard.",
      },
      {
        question: "What is your first-pass claim acceptance rate?",
        answer:
          "Our first-pass claim acceptance rate consistently exceeds 96%, compared to the industry average of 80-85%. This means faster reimbursements and fewer denials for your practice.",
      },
      {
        question: "How long does the onboarding process take?",
        answer:
          "Typical onboarding takes 2-4 weeks, during which we set up system integrations, configure payer enrollments, and train on your specific workflows. There is zero downtime during the transition.",
      },
    ],
    metaTitle: "Medical Billing Services | Expert Claims Management",
    metaDescription:
      "Professional medical billing services with 96%+ first-pass acceptance rate. Reduce denials, accelerate payments, and increase revenue for your healthcare practice.",
  },
  {
    slug: "medical-coding",
    title: "Medical Coding Services",
    shortTitle: "Medical Coding",
    description:
      "Accurate CPT, ICD-10, and HCPCS coding by certified medical coders to ensure maximum reimbursement and compliance.",
    longDescription:
      "Accurate medical coding is the foundation of successful revenue cycle management. Our team of certified coders (CPC, CCS) ensures that every procedure and diagnosis is coded correctly using the latest CPT, ICD-10-CM, and HCPCS Level II code sets. We stay current with annual code updates and payer-specific guidelines to maximize your reimbursements while maintaining full compliance.",
    icon: Code,
    features: [
      "CPT, ICD-10-CM, and HCPCS Level II coding",
      "Specialty-specific coding expertise",
      "Coding audits and compliance reviews",
      "Annual code update implementation",
      "Modifier optimization and validation",
      "E/M level documentation review",
    ],
    benefits: [
      "Reduce coding errors by 90%+",
      "Maximize reimbursement with accurate code assignment",
      "Stay compliant with OIG and CMS guidelines",
      "Reduce audit risk with proper documentation",
      "Faster claim processing through clean coding",
    ],
    faq: [
      {
        question: "What coding certifications do your team members hold?",
        answer:
          "Our coding team holds certifications including CPC (Certified Professional Coder), CCS (Certified Coding Specialist), and specialty-specific certifications. All coders undergo continuous education to maintain their credentials.",
      },
      {
        question: "Do you handle specialty-specific coding?",
        answer:
          "Yes, we have coders trained in over 40 medical specialties including cardiology, orthopedics, mental health, dermatology, gastroenterology, and more. Each specialty has unique coding requirements that our team understands deeply.",
      },
    ],
    metaTitle: "Medical Coding Services | Certified CPT & ICD-10 Coders",
    metaDescription:
      "Certified medical coding services for CPT, ICD-10, and HCPCS. Reduce coding errors by 90%, maximize reimbursements, and ensure compliance with OIG guidelines.",
  },
  {
    slug: "revenue-cycle-management",
    title: "Revenue Cycle Management",
    shortTitle: "RCM",
    description:
      "Comprehensive revenue cycle management to optimize cash flow, reduce days in accounts receivable, and improve your bottom line.",
    longDescription:
      "Revenue Cycle Management (RCM) encompasses every financial step from patient registration to final payment. Our end-to-end RCM services optimize each touchpoint to accelerate cash flow, reduce denials, and maximize collections. We use data-driven analytics to identify bottlenecks, track KPIs, and continuously improve your revenue performance.",
    icon: TrendingUp,
    features: [
      "End-to-end revenue cycle optimization",
      "Real-time KPI dashboards and analytics",
      "Charge capture optimization",
      "Contract management and fee schedule analysis",
      "Underpayment identification and recovery",
      "Comprehensive denial management program",
    ],
    benefits: [
      "Reduce days in A/R to under 35 days",
      "Increase net collections by 15-25%",
      "Achieve 96%+ clean claim rate",
      "Full visibility into financial performance",
      "Proactive identification of revenue leaks",
    ],
    faq: [
      {
        question: "What is Revenue Cycle Management (RCM)?",
        answer:
          "Revenue Cycle Management is the financial process that healthcare organizations use to track patient care episodes from registration and appointment scheduling to the final payment of a balance. It includes claims processing, payment posting, denial management, and accounts receivable follow-up.",
      },
      {
        question: "How quickly can I see results from RCM services?",
        answer:
          "Most practices see measurable improvements within the first 60-90 days, including reduced denial rates and faster payment cycles. Full optimization typically occurs within 6 months as we fine-tune processes specific to your practice.",
      },
    ],
    metaTitle: "Revenue Cycle Management Services | Optimize Cash Flow",
    metaDescription:
      "End-to-end revenue cycle management services. Reduce A/R days to under 35, increase collections by 15-25%, and achieve 96%+ clean claim rate.",
  },
  {
    slug: "denial-management",
    title: "Denial Management Services",
    shortTitle: "Denial Management",
    description:
      "Expert claim denial analysis, appeals, and prevention strategies to recover lost revenue and minimize future denials.",
    longDescription:
      "Claim denials cost healthcare practices thousands of dollars in lost revenue every month. Our denial management program combines root cause analysis, expert appeals, and preventive strategies to recover denied claims and prevent future denials. We track denial patterns, identify systemic issues, and implement corrective actions to continuously reduce your denial rate.",
    icon: ShieldAlert,
    features: [
      "Root cause analysis of all denied claims",
      "Expert appeal letter preparation and submission",
      "Denial pattern tracking and trending",
      "Payer-specific denial prevention strategies",
      "Underpayment identification and appeals",
      "Monthly denial performance reporting",
    ],
    benefits: [
      "Recover up to 85% of denied claims",
      "Reduce denial rate to under 4%",
      "Prevent recurring denial patterns",
      "Maximize revenue from appeals",
      "Data-driven denial prevention program",
    ],
    faq: [
      {
        question: "What are the most common reasons for claim denials?",
        answer:
          "The most common denial reasons include missing or incorrect patient information, coding errors, lack of prior authorization, timely filing issues, duplicate claims, and medical necessity documentation gaps. Our denial management program addresses each of these systematically.",
      },
      {
        question: "What is your success rate on claim appeals?",
        answer:
          "We maintain an appeal success rate of 75-85%, significantly higher than the industry average of 50-60%. Our success comes from thorough root cause analysis, proper documentation, and deep understanding of payer-specific appeal requirements.",
      },
    ],
    metaTitle: "Denial Management Services | Recover Lost Revenue",
    metaDescription:
      "Expert denial management services that recover up to 85% of denied claims. Root cause analysis, appeal preparation, and prevention strategies for healthcare practices.",
  },
  {
    slug: "provider-credentialing",
    title: "Provider Credentialing Services",
    shortTitle: "Credentialing",
    description:
      "Full-service provider enrollment and credentialing with insurance payers to ensure uninterrupted reimbursements.",
    longDescription:
      "Provider credentialing is the critical process of enrolling healthcare providers with insurance payers. Our credentialing team handles the entire process from initial application through approval, including CAQH profile management, payer enrollment, and re-credentialing. We ensure your providers are credentialed with all relevant payers to maximize your patient base and revenue.",
    icon: BadgeCheck,
    features: [
      "Initial credentialing with all major payers",
      "CAQH profile setup and maintenance",
      "Re-credentialing management",
      "Group and individual enrollment",
      "Medicare and Medicaid enrollment",
      "State license and DEA verification",
    ],
    benefits: [
      "Reduce credentialing timelines by 40%",
      "Prevent revenue loss from enrollment gaps",
      "Maintain up-to-date payer enrollments",
      "Handle complex multi-state credentialing",
      "Zero missed re-credentialing deadlines",
    ],
    faq: [
      {
        question: "How long does the credentialing process take?",
        answer:
          "Provider credentialing typically takes 60-120 days depending on the insurance payer. Some commercial payers process in 30-45 days, while Medicare and Medicaid may take up to 180 days. We expedite the process by submitting complete, accurate applications from the start.",
      },
      {
        question: "Do you handle re-credentialing?",
        answer:
          "Yes, we manage the complete re-credentialing lifecycle. We track all re-credentialing deadlines, update necessary documentation, and submit applications well before expiration to prevent any gaps in your enrollment status.",
      },
    ],
    metaTitle: "Provider Credentialing Services | Payer Enrollment Experts",
    metaDescription:
      "Professional provider credentialing and payer enrollment services. Reduce credentialing timelines by 40%, prevent enrollment gaps, and maximize your provider network.",
  },
  {
    slug: "eligibility-verification",
    title: "Eligibility Verification Services",
    shortTitle: "Eligibility Verification",
    description:
      "Real-time insurance eligibility and benefits verification to prevent claim denials and reduce patient billing surprises.",
    longDescription:
      "Insurance eligibility verification before patient encounters is essential for reducing claim denials and improving the patient financial experience. Our team verifies insurance coverage, benefits, copays, deductibles, and prior authorization requirements before every appointment, ensuring your front office has the information needed to collect payments accurately.",
    icon: ClipboardCheck,
    features: [
      "Real-time insurance eligibility checks",
      "Benefits and coverage verification",
      "Copay and deductible confirmation",
      "Prior authorization management",
      "Patient responsibility estimation",
      "Batch verification for scheduled patients",
    ],
    benefits: [
      "Reduce eligibility-related denials by 90%",
      "Improve upfront patient collections",
      "Prevent surprise billing issues",
      "Streamline front-office workflows",
      "Verify coverage for all scheduled patients",
    ],
    faq: [
      {
        question: "How far in advance do you verify eligibility?",
        answer:
          "We verify eligibility 48-72 hours before scheduled appointments, giving your front office team ample time to address any issues. We also perform same-day verifications for walk-in patients and urgent cases.",
      },
    ],
    metaTitle: "Eligibility Verification Services | Insurance Benefits Check",
    metaDescription:
      "Real-time insurance eligibility verification services. Reduce eligibility-related denials by 90% and improve upfront patient collections for your practice.",
  },
  {
    slug: "accounts-receivable-management",
    title: "Accounts Receivable Management",
    shortTitle: "AR Management",
    description:
      "Aggressive accounts receivable follow-up and recovery services to reduce aging A/R and improve cash flow.",
    longDescription:
      "Aging accounts receivable represents lost revenue for healthcare practices. Our A/R management team systematically works aged claims through follow-up, appeals, and recovery strategies. We prioritize high-value claims, identify payment patterns, and implement corrective actions to prevent future A/R accumulation.",
    icon: DollarSign,
    features: [
      "Systematic A/R aging bucket management",
      "Prioritized follow-up by dollar value",
      "Insurance and patient A/R recovery",
      "Payment plan setup and management",
      "Bad debt reduction strategies",
      "Weekly A/R aging reports",
    ],
    benefits: [
      "Reduce A/R over 90 days by 50%+",
      "Accelerate cash collection cycles",
      "Recover revenue from aged claims",
      "Reduce bad debt write-offs",
      "Transparent A/R tracking and reporting",
    ],
    faq: [
      {
        question: "Can you help with our existing aged A/R?",
        answer:
          "Absolutely. We can take on your existing aged A/R as a standalone project or as part of our ongoing billing services. Our team will analyze your aging buckets, prioritize high-value claims, and systematically work through the backlog to recover as much revenue as possible.",
      },
    ],
    metaTitle: "Accounts Receivable Management | A/R Recovery Services",
    metaDescription:
      "Expert accounts receivable management services. Reduce A/R over 90 days by 50%+, accelerate collections, and recover revenue from aged claims.",
  },
  {
    slug: "medical-billing-audit",
    title: "Medical Billing Audit Services",
    shortTitle: "Billing Audit",
    description:
      "Comprehensive billing audits to identify revenue leaks, coding errors, and compliance risks in your practice.",
    longDescription:
      "A medical billing audit is a thorough examination of your practice's billing processes, coding accuracy, and compliance posture. Our audit team reviews a statistically significant sample of claims to identify patterns of undercoding, overcoding, missed charges, and payer underpayments. We deliver a detailed report with actionable recommendations to optimize your revenue.",
    icon: Search,
    features: [
      "Comprehensive coding accuracy review",
      "Charge capture analysis",
      "Payer contract compliance verification",
      "Underpayment identification",
      "Compliance risk assessment",
      "Detailed findings and recommendations report",
    ],
    benefits: [
      "Identify up to 15% in missed revenue",
      "Reduce compliance and audit risk",
      "Optimize coding accuracy",
      "Verify payer contract compliance",
      "Free initial billing assessment",
    ],
    faq: [
      {
        question: "Is the initial billing audit really free?",
        answer:
          "Yes, we offer a complimentary billing assessment that reviews a sample of your recent claims to identify potential issues and estimate revenue recovery opportunities. This no-obligation analysis helps you understand where your billing can be improved.",
      },
    ],
    metaTitle: "Medical Billing Audit Services | Free Billing Assessment",
    metaDescription:
      "Complimentary medical billing audit services. Identify up to 15% in missed revenue, reduce compliance risk, and optimize your practice's billing performance.",
  },
  {
    slug: "website-development",
    category: "digital",
    title: "Healthcare Website Development",
    shortTitle: "Web Development",
    description:
      "Custom, HIPAA-aware website design and development for healthcare practices with SEO optimization and modern user experience.",
    longDescription:
      "Your website is your practice's digital front door. We build custom, mobile-first websites for healthcare providers that are fast, secure, and optimized for search engines. From patient portals to appointment scheduling, we create digital experiences that convert visitors into patients while maintaining HIPAA compliance standards.",
    icon: Globe,
    features: [
      "Custom responsive website design",
      "SEO-optimized architecture and content",
      "Patient portal integration",
      "Online appointment scheduling",
      "HIPAA-compliant contact forms",
      "Google Business Profile optimization",
    ],
    benefits: [
      "Increase patient acquisition by 40%",
      "Rank higher in local search results",
      "Mobile-first design for all devices",
      "Ultra-fast load times under 2 seconds",
      "ADA-accessible design standards",
    ],
    faq: [
      {
        question: "Do you build HIPAA-compliant websites?",
        answer:
          "Yes, we design all healthcare websites with HIPAA compliance in mind. This includes secure contact forms, encrypted data transmission (SSL), proper data handling practices, and integration with HIPAA-compliant third-party tools for patient communications.",
      },
    ],
    metaTitle: "Healthcare Website Development | Medical Practice Websites",
    metaDescription:
      "Custom healthcare website development with SEO optimization. HIPAA-aware, mobile-first medical practice websites that convert visitors into patients.",
  },
  {
    slug: "digital-marketing",
    category: "digital",
    title: "Healthcare Digital Marketing",
    shortTitle: "Digital Marketing",
    description:
      "Comprehensive digital marketing services for healthcare providers including SEO, social media, and reputation management.",
    longDescription:
      "Growing your practice requires a strategic digital presence. Our healthcare-specific marketing services cover SEO, content marketing, social media management, reputation management, and paid advertising. We understand the unique regulations and sensitivities of healthcare marketing and deliver results that grow your patient base ethically and effectively.",
    icon: Megaphone,
    features: [
      "Healthcare SEO and content marketing",
      "Social media management",
      "Online reputation management",
      "Google Ads and PPC campaigns",
      "Patient review generation strategies",
      "Monthly analytics and ROI reporting",
    ],
    benefits: [
      "Increase online visibility and patient inquiries",
      "Build a strong online reputation",
      "Targeted advertising to your ideal patient demographics",
      "Measurable ROI with transparent reporting",
      "HIPAA-compliant marketing practices",
    ],
    faq: [
      {
        question: "Is healthcare digital marketing different from regular marketing?",
        answer:
          "Yes, healthcare marketing must comply with HIPAA regulations, state medical advertising laws, and platform-specific healthcare policies. We ensure all marketing activities are compliant while still being effective at reaching and converting potential patients.",
      },
    ],
    metaTitle: "Healthcare Digital Marketing | Medical Practice Marketing",
    metaDescription:
      "Healthcare digital marketing services including SEO, social media, and reputation management. HIPAA-compliant marketing that grows your patient base.",
  },
  {
    slug: "healthcare-it-support",
    category: "digital",
    title: "Healthcare IT Support",
    shortTitle: "IT Support",
    description:
      "Dedicated IT support for healthcare practices including EHR/EMR management, network security, and HIPAA compliance.",
    longDescription:
      "Healthcare practices rely on technology for every aspect of operations. Our dedicated IT support team specializes in healthcare technology, from EHR/EMR system management to network security and HIPAA compliance. We provide proactive monitoring, rapid issue resolution, and strategic technology planning to keep your practice running smoothly.",
    icon: Monitor,
    features: [
      "EHR/EMR system management and optimization",
      "Network security and monitoring",
      "HIPAA compliance technology audits",
      "Help desk and technical support",
      "Data backup and disaster recovery",
      "Technology planning and consulting",
    ],
    benefits: [
      "Minimize downtime with proactive monitoring",
      "Maintain HIPAA technology compliance",
      "Secure patient data with enterprise-grade security",
      "Reduce IT costs with managed services",
      "Expert support from healthcare IT specialists",
    ],
    faq: [
      {
        question: "What EHR systems do you support?",
        answer:
          "We support all major EHR/EMR systems including Epic, Cerner, Athenahealth, eClinicalWorks, DrChrono, Practice Fusion, Kareo, and many more. Our team has experience with both cloud-based and on-premise systems.",
      },
    ],
    metaTitle: "Healthcare IT Support | Medical Practice Technology Services",
    metaDescription:
      "Dedicated healthcare IT support services. EHR management, network security, HIPAA compliance, and technology consulting for medical practices.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getBillingServices(): Service[] {
  return services.filter((s) => s.category !== "digital");
}

export function getDigitalServices(): Service[] {
  return services.filter((s) => s.category === "digital");
}
