import {
  Heart,
  Brain,
  Bone,
  Stethoscope,
  Droplets,
  Baby,
  Users,
  Eye,
  Activity,
  Zap,
} from "lucide-react";

export interface Specialty {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  icon: typeof Heart;
  commonCodes: string[];
  challenges: string[];
  metaTitle: string;
  metaDescription: string;
}

export const specialties: Specialty[] = [
  {
    slug: "cardiology",
    title: "Cardiology Billing Services",
    shortTitle: "Cardiology",
    description:
      "Specialized billing for cardiology practices including interventional, diagnostic, and preventive cardiology procedures.",
    longDescription:
      "Cardiology billing requires deep expertise in complex procedure codes, bundling rules, and modifier usage. Our cardiology billing specialists understand the nuances of interventional, diagnostic, and preventive cardiology coding. From cardiac catheterizations to stress tests and echocardiograms, we ensure accurate coding and maximum reimbursement for every procedure.",
    icon: Heart,
    commonCodes: [
      "Cardiac catheterization (93451-93572)",
      "Echocardiography (93303-93352)",
      "Stress testing (93015-93018)",
      "Pacemaker/ICD procedures (33206-33249)",
      "Coronary interventions (92920-92944)",
    ],
    challenges: [
      "Complex bundling rules for cardiac procedures",
      "Modifier usage for multiple procedure reporting",
      "Prior authorization requirements for expensive tests",
      "Accurate E/M coding for high-complexity visits",
    ],
    metaTitle: "Cardiology Billing Services | Cardiac Practice Billing",
    metaDescription:
      "Expert cardiology billing services for interventional, diagnostic, and preventive cardiology. Maximize reimbursements with specialty-specific coding expertise.",
  },
  {
    slug: "mental-health",
    title: "Mental Health Billing Services",
    shortTitle: "Mental Health",
    description:
      "Billing expertise for psychiatry, psychology, and behavioral health practices with complex payer requirements.",
    longDescription:
      "Mental health billing has unique challenges including session-based coding, varying visit lengths, and complex payer policies around behavioral health coverage. Our mental health billing team understands the nuances of psychiatric evaluation codes, psychotherapy codes, and the specific documentation requirements for behavioral health services.",
    icon: Brain,
    commonCodes: [
      "Psychiatric evaluation (90791-90792)",
      "Psychotherapy (90832-90840)",
      "Psychotherapy add-on codes (90833-90838)",
      "Psychological testing (96130-96139)",
      "Crisis intervention (90839-90840)",
    ],
    challenges: [
      "Session duration tracking and code selection",
      "Payer-specific behavioral health carve-outs",
      "Prior authorization for therapy sessions",
      "Telehealth billing for mental health visits",
    ],
    metaTitle: "Mental Health Billing Services | Psychiatry & Psychology Billing",
    metaDescription:
      "Specialized mental health billing for psychiatry, psychology, and behavioral health. Navigate complex payer requirements and maximize reimbursements.",
  },
  {
    slug: "orthopedics",
    title: "Orthopedic Billing Services",
    shortTitle: "Orthopedics",
    description:
      "Specialized billing for orthopedic practices covering surgical, non-surgical, and rehabilitation services.",
    longDescription:
      "Orthopedic billing involves complex surgical codes, global period management, and implant billing. Our orthopedic billing specialists are experts in musculoskeletal procedure coding, from fracture care and joint replacements to arthroscopic surgeries and physical therapy.",
    icon: Bone,
    commonCodes: [
      "Fracture care (25600-27848)",
      "Arthroscopy procedures (29805-29999)",
      "Joint replacement (27130-27447)",
      "Spinal procedures (22551-22853)",
      "Physical therapy (97110-97542)",
    ],
    challenges: [
      "Global period management for surgical cases",
      "Implant billing and coding",
      "Workers' compensation and personal injury billing",
      "Complex modifier usage for multiple procedures",
    ],
    metaTitle: "Orthopedic Billing Services | Musculoskeletal Practice Billing",
    metaDescription:
      "Expert orthopedic billing services for surgical, non-surgical, and rehabilitation services. Navigate complex surgical codes and global periods.",
  },
  {
    slug: "primary-care",
    title: "Primary Care Billing Services",
    shortTitle: "Primary Care",
    description:
      "Comprehensive billing for family medicine, internal medicine, and general practice with E/M optimization.",
    longDescription:
      "Primary care billing requires expertise in E/M coding, preventive medicine, chronic care management, and the growing array of value-based care programs. Our primary care billing team ensures your practice captures all billable services while maintaining compliance with the latest E/M documentation guidelines.",
    icon: Stethoscope,
    commonCodes: [
      "Office visits E/M (99202-99215)",
      "Preventive medicine (99381-99397)",
      "Chronic care management (99490-99491)",
      "Annual wellness visits (G0438-G0439)",
      "Transitional care management (99495-99496)",
    ],
    challenges: [
      "E/M level selection under 2021 guidelines",
      "Capturing chronic care management revenue",
      "Quality measure reporting for MIPS/MACRA",
      "Telehealth vs in-person visit coding",
    ],
    metaTitle: "Primary Care Billing Services | Family Medicine Billing",
    metaDescription:
      "Primary care billing services for family medicine and internal medicine. Optimize E/M coding, capture chronic care management revenue, and meet quality measures.",
  },
  {
    slug: "nephrology",
    title: "Nephrology Billing Services",
    shortTitle: "Nephrology",
    description:
      "Specialized billing for nephrology practices including dialysis, transplant, and chronic kidney disease management.",
    longDescription:
      "Nephrology billing is uniquely complex, involving monthly capitation for dialysis patients, transplant-related services, and chronic kidney disease management across multiple stages. Our nephrology billing specialists understand ESRD bundling rules, MCP calculations, and the specific coding requirements for renal services.",
    icon: Droplets,
    commonCodes: [
      "Monthly capitation dialysis (90960-90970)",
      "Dialysis procedures (90935-90947)",
      "Renal transplant management (90951-90959)",
      "Kidney biopsy (50200)",
      "CKD management (E/M with specific ICD-10)",
    ],
    challenges: [
      "ESRD monthly capitation calculations",
      "Dialysis bundling rules and composite rates",
      "Transitional drug add-on payment adjustments",
      "CKD staging and progression documentation",
    ],
    metaTitle: "Nephrology Billing Services | Renal Practice Billing",
    metaDescription:
      "Specialized nephrology billing for dialysis, transplant, and CKD management. Expert ESRD billing with accurate monthly capitation calculations.",
  },
  {
    slug: "obgyn",
    title: "OB/GYN Billing Services",
    shortTitle: "OB/GYN",
    description:
      "Comprehensive billing for obstetrics and gynecology practices including global OB packages and gynecological procedures.",
    longDescription:
      "OB/GYN billing combines the complexity of global obstetric packages with gynecological surgical and preventive services. Our OB/GYN billing team expertly manages global maternity billing, handles complicated delivery scenarios, and ensures proper coding for gynecological procedures from routine screenings to complex surgeries.",
    icon: Baby,
    commonCodes: [
      "Global OB packages (59400-59622)",
      "Antepartum care (59425-59426)",
      "Gynecological procedures (58100-58999)",
      "Preventive gynecology (99384-99395)",
      "Colposcopy (57452-57461)",
    ],
    challenges: [
      "Global OB package management and exclusions",
      "High-risk pregnancy billing complexities",
      "Handling complications during delivery",
      "Ultrasound coding and supervision rules",
    ],
    metaTitle: "OB/GYN Billing Services | Obstetrics & Gynecology Billing",
    metaDescription:
      "Expert OB/GYN billing services for obstetric and gynecological practices. Manage global OB packages, complex deliveries, and gynecological procedures.",
  },
  {
    slug: "pediatrics",
    title: "Pediatric Billing Services",
    shortTitle: "Pediatrics",
    description:
      "Specialized billing for pediatric practices including well-child visits, immunization administration, and developmental screenings.",
    longDescription:
      "Pediatric billing requires knowledge of age-specific coding, vaccine administration billing, and the unique preventive care schedules for children. Our pediatric billing specialists ensure your practice captures all billable services, from well-child visits and immunizations to developmental screenings and chronic condition management.",
    icon: Users,
    commonCodes: [
      "Well-child visits (99381-99395)",
      "Immunization administration (90460-90474)",
      "Developmental screening (96110)",
      "Vision screening (99177)",
      "Hearing screening (92551)",
    ],
    challenges: [
      "Age-specific coding requirements",
      "Vaccine administration billing and VFC programs",
      "Medicaid-specific billing rules for children",
      "Behavioral health screening documentation",
    ],
    metaTitle: "Pediatric Billing Services | Children's Practice Billing",
    metaDescription:
      "Pediatric billing services for well-child visits, immunizations, and developmental screenings. Navigate age-specific coding and Medicaid requirements.",
  },
  {
    slug: "dermatology",
    title: "Dermatology Billing Services",
    shortTitle: "Dermatology",
    description:
      "Expert billing for dermatology practices covering medical, surgical, and cosmetic dermatology procedures.",
    longDescription:
      "Dermatology billing spans medical, surgical, and cosmetic services, each with different billing requirements. Our dermatology billing team understands destruction codes, excision coding with margins, Mohs surgery billing, and the important distinction between covered medical procedures and non-covered cosmetic services.",
    icon: Eye,
    commonCodes: [
      "Destruction of lesions (17000-17286)",
      "Excision of lesions (11400-11646)",
      "Mohs surgery (17311-17315)",
      "Biopsy procedures (11102-11107)",
      "Phototherapy (96900-96999)",
    ],
    challenges: [
      "Medical vs cosmetic service determination",
      "Complex excision coding with margin calculations",
      "Multiple lesion destruction coding rules",
      "Path lab billing integration",
    ],
    metaTitle: "Dermatology Billing Services | Skin Care Practice Billing",
    metaDescription:
      "Expert dermatology billing for medical, surgical, and cosmetic services. Accurate lesion coding, Mohs surgery billing, and cosmetic vs medical differentiation.",
  },
  {
    slug: "gastroenterology",
    title: "Gastroenterology Billing Services",
    shortTitle: "Gastroenterology",
    description:
      "Specialized billing for GI practices including endoscopy procedures, liver disease management, and IBD care.",
    longDescription:
      "Gastroenterology billing involves complex endoscopic procedure coding, ASC facility billing, and chronic disease management for conditions like IBD, GERD, and liver disease. Our GI billing specialists ensure accurate coding for colonoscopies, upper endoscopies, and the various therapeutic interventions performed during these procedures.",
    icon: Activity,
    commonCodes: [
      "Colonoscopy (45378-45398)",
      "Upper endoscopy (43235-43259)",
      "ERCP procedures (43260-43278)",
      "Capsule endoscopy (91110-91111)",
      "Liver biopsy (47000-47001)",
    ],
    challenges: [
      "Multiple procedure reporting during endoscopy",
      "Screening vs diagnostic colonoscopy coding",
      "ASC vs hospital outpatient billing differences",
      "Modifier usage for additional procedures",
    ],
    metaTitle: "Gastroenterology Billing Services | GI Practice Billing",
    metaDescription:
      "Expert gastroenterology billing for endoscopy, liver disease, and IBD management. Maximize reimbursements with accurate GI procedure coding.",
  },
  {
    slug: "urgent-care",
    title: "Urgent Care Billing Services",
    shortTitle: "Urgent Care",
    description:
      "High-volume billing services for urgent care centers with fast turnaround on claims and efficient denial management.",
    longDescription:
      "Urgent care billing demands speed and accuracy to handle high patient volumes. Our urgent care billing team is optimized for fast claim turnaround, handling everything from E/M coding to in-house laboratory and radiology billing. We ensure every visit is properly coded and submitted within 24 hours of the encounter.",
    icon: Zap,
    commonCodes: [
      "E/M office visits (99201-99215)",
      "Wound repair (12001-13160)",
      "Fracture care (initial treatment codes)",
      "In-house lab (CLIA-waived tests)",
      "X-ray interpretation (70000-79999)",
    ],
    challenges: [
      "High-volume claim processing efficiency",
      "Accurate E/M coding for varied acuity levels",
      "In-house ancillary service billing (lab, x-ray)",
      "Workers' comp and auto accident billing",
    ],
    metaTitle: "Urgent Care Billing Services | Walk-In Clinic Billing",
    metaDescription:
      "High-volume urgent care billing services with 24-hour claim turnaround. Efficient claims processing, E/M coding, and ancillary service billing for urgent care centers.",
  },
];

export function getSpecialtyBySlug(slug: string): Specialty | undefined {
  return specialties.find((s) => s.slug === slug);
}
