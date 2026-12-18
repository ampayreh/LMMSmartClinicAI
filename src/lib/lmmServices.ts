import type { LmmIconName } from "@/components/LmmIcon";

export type ClinicService = {
  slug: string;
  title: string;
  icon: LmmIconName;
  desc: string;
  intro: string;
  details: string[];
  related: string;
  relatedLabel: string;
};

export const LMM_SERVICES: ClinicService[] = [
  {
    slug: "laboratory",
    title: "Laboratory",
    icon: "lab",
    desc: "On-site testing for malaria, HIV, syphilis, pregnancy, blood sugar and H. pylori. Results are usually available the same day.",
    intro: "Our on-site laboratory offers essential tests for malaria, HIV, syphilis, pregnancy, blood sugar and H. pylori, plus urinalysis. HIV testing is confidential and includes counselling, and results are usually available the same day.",
    details: ["Malaria rapid diagnostic test (RDT)", "Confidential HIV testing with counselling", "Syphilis screening", "Pregnancy test (HCG)", "H. pylori testing", "Blood sugar testing", "Urinalysis (a urine test)"],
    related: "/services/lab-diagnostics",
    relatedLabel: "Explore laboratory and pharmacy services",
  },
  {
    slug: "delivery",
    title: "Delivery",
    icon: "delivery",
    desc: "Support during birth from an experienced registered midwife, with care for you and your newborn.",
    intro: "An experienced registered midwife supports you during labour and birth, with essential newborn care and immediate postnatal monitoring. Referral arrangements are in place if complications arise.",
    details: ["Skilled birth attendance by a registered midwife", "Clean, equipped delivery environment", "Essential newborn care", "Mama kit provision", "Immediate postnatal monitoring", "Referral arrangements if complications arise"],
    related: "/services/maternal-health",
    relatedLabel: "Explore maternal health services",
  },
  {
    slug: "antenatal-care",
    title: "Antenatal care",
    icon: "antenatal",
    desc: "Care during pregnancy, including regular check-ups, nutrition advice and preparation for birth.",
    intro: "Regular check-ups help us monitor your pregnancy, provide nutrition advice and prepare for birth. If your pregnancy is high risk, we coordinate referral for additional care.",
    details: ["Pregnancy confirmation and health assessment", "Regular pregnancy check-ups", "Nutrition counselling and supplement guidance", "Birth preparation and delivery planning", "Referral coordination for high-risk pregnancies", "Bring your antenatal care (ANC) card if you have one"],
    related: "/services/maternal-health",
    relatedLabel: "Explore maternal health services",
  },
  {
    slug: "immunisation",
    title: "Immunisation",
    icon: "immunisation",
    desc: "Child and adult vaccinations following the national immunisation schedule.",
    intro: "We vaccinate children and adults following the national immunisation schedule and keep records for follow-up. Mothers who bring children for immunisation can also join Tuesday health education.",
    details: ["Routine childhood immunisations", "Adult vaccination support", "Record-keeping and follow-up", "Tuesday health education for mothers bringing children for immunisation"],
    related: "/services/community-outreach",
    relatedLabel: "Learn about our community work",
  },
  {
    slug: "pharmacy",
    title: "Drug sales (pharmacy)",
    icon: "pharmacy",
    desc: "Essential medicines for common conditions, maternal health, long-term conditions and children.",
    intro: "Our pharmacy stocks essential medicines for common conditions, maternal health, hypertension, diabetes and children. Medicines are sourced through Joint Medical Stores and other approved suppliers.",
    details: ["Antimalarials and antibiotics", "Pain management medicines", "Maternal health supplements", "Hypertension and diabetes medicines", "Paediatric formulations", "Medicines sourced through Joint Medical Stores and other approved suppliers"],
    related: "/services/lab-diagnostics",
    relatedLabel: "Explore laboratory and pharmacy services",
  },
  {
    slug: "post-abortion-care",
    title: "Post-abortion care",
    icon: "post-abortion-care",
    desc: "Private, respectful care after pregnancy loss, with support for your recovery and wellbeing.",
    intro: "After pregnancy loss, you can receive a health assessment, recovery support and counselling in a private, respectful setting. Family planning counselling and follow-up are also available.",
    details: ["Health assessment", "Counselling and recovery support", "Family planning counselling", "Follow-up support"],
    related: "/services/maternal-health",
    relatedLabel: "Explore maternal health services",
  },
  {
    slug: "treatment-opd",
    title: "Treatment / OPD",
    icon: "outpatient",
    desc: "Consultations, diagnosis and treatment for women, men and children. Outpatient care means you do not stay overnight.",
    intro: "Visit for clinical assessment, treatment and prescriptions for common illnesses, long-term conditions and children's health. Outpatient care means you do not stay overnight. Walk-ins and planned visits are welcome, with referral when needed.",
    details: ["Clinical assessment and diagnosis", "Treatment and prescriptions", "Care for common illnesses", "Chronic disease monitoring", "Child and paediatric consultations", "Referral when needed", "Walk-ins and planned visits welcome"],
    related: "/services/outpatient-care",
    relatedLabel: "Explore outpatient care",
  },
  {
    slug: "ultrasound",
    title: "Ultrasound scan",
    icon: "ultrasound",
    desc: "Ultrasound uses sound waves to create images inside your body. Contact the front desk to prepare for your scan.",
    intro: "Ultrasound uses sound waves to create images inside your body. Contact the front desk before your visit to confirm availability and find out how to prepare for your scan.",
    details: ["Ask the front desk about availability and preparation for your scan"],
    related: "/contact",
    relatedLabel: "Ask about ultrasound availability",
  },
  {
    slug: "family-planning",
    title: "Family planning",
    icon: "family-planning",
    desc: "Confidential counselling to help you choose a family planning method that suits you.",
    intro: "Confidential counselling helps you choose between oral contraceptives, injectables, implants, IUDs and emergency contraception. Follow-up support is available for your chosen method.",
    details: ["Oral contraceptives", "Injectable contraceptives", "Implants (Implanon, Jadelle)", "Intrauterine devices (IUDs)", "Emergency contraception", "Counselling and follow-up support"],
    related: "/services/maternal-health",
    relatedLabel: "Explore maternal health services",
  },
];
