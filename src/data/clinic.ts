export const CLINIC_INFO = {
  name: "Smile Craft Dental Studio",
  tagline: "Painless dentistry. Confident smiles.",
  doctor: {
    name: "Dr. Aarav Mehta",
    qualifications: "BDS, MDS (Orthodontics)",
    experience: "12+ years experience",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Dr. Aarav Mehta, lead orthodontist at Smile Craft Dental Studio, smiling in clinical attire",
  },
  address: "2nd Floor, Orbit Plaza, Main Road, Mumbai, India",
  phoneDisplay: "+91 9800000000",
  phoneHref: "tel:+919800000000",
  whatsappNumber: "919800000000",
  timings: "Mon-Sat 10:00 AM - 8:00 PM, Sunday by appointment",
  stats: [
    { value: "12+ years", label: "Clinical experience" },
    { value: "5,000+", label: "Happy patients treated" },
    { value: "4.9★", label: "Google rating across verified visits" },
  ],
};

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price: string;
  iconName:
  | "ShieldCheck"
  | "Smile"
  | "Sparkles"
  | "Cross"
  | "Baby"
  | "Sun";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "root-canal",
    title: "Root Canal",
    description:
      "Single-sitting rotary endodontics with digital X-rays and computer-guided numbing for zero-stress relief.",
    price: "Starting from ₹3,500",
    iconName: "ShieldCheck",
  },
  {
    id: "braces-aligners",
    title: "Braces & Clear Aligners",
    description:
      "Custom 3D-scanned clear aligners and ceramic braces planned directly by Dr. Aarav Mehta, MDS (Orthodontics).",
    price: "Starting from ₹28,000",
    iconName: "Smile",
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    description:
      "Enamel-safe in-clinic LED whitening that lifts years of coffee and tea stains in a single 45-minute session.",
    price: "Starting from ₹6,500",
    iconName: "Sparkles",
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    description:
      "Biocompatible titanium implants with custom ceramic crowns designed to match your natural bite and shade.",
    price: "Starting from ₹22,000",
    iconName: "Cross",
  },
  {
    id: "kids-dentistry",
    title: "Kids Dentistry",
    description:
      "Gentle first check-ups, painless cavity sealants, and fluoride care in a calm, child-friendly setting.",
    price: "Starting from ₹800",
    iconName: "Baby",
  },
  {
    id: "smile-makeover",
    title: "Smile Makeover",
    description:
      "Minimal-prep porcelain veneers and composite bonding tailored to your facial proportions and natural speech.",
    price: "Starting from ₹14,000",
    iconName: "Sun",
  },
];

export interface TransformationCase {
  id: string;
  title: string;
  duration: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export const TRANSFORMATIONS: TransformationCase[] = [
  {
    id: "aligner-gap",
    title: "Midline Gap Closure with Clear Aligners",
    duration: "7 months",
    summary:
      "Closed a 3.5 mm upper front gap without metal brackets using 18 custom clear aligner trays.",
    beforeImage:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    beforeAlt: "Patient dental assessment prior to clear aligner treatment",
    afterAlt: "Confident aligned smile after 7 months of clear aligner therapy",
  },
  {
    id: "whitening-veneers",
    title: "Enamel Whitening & Edge Bonding",
    duration: "2 visits",
    summary:
      "Removed deep tea staining and restored chipped incisal edges with shade-matched composite resin.",
    beforeImage:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
    beforeAlt: "Dental shade evaluation before whitening and bonding",
    afterAlt: "Bright, even smile following enamel whitening and edge restoration",
  },
  {
    id: "ceramic-braces",
    title: "Crowding Correction with Ceramic Braces",
    duration: "11 months",
    summary:
      "Aligned severe lower crowding and balanced the bite with tooth-coloured self-ligating brackets.",
    beforeImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
    beforeAlt: "Orthodontic consultation for lower arch crowding",
    afterAlt: "Balanced, aligned smile after ceramic orthodontic care",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Hospital-Grade Sterilization",
    description:
      "7-step Class-B autoclave protocol with sealed, pouch-packed instruments opened right in front of you.",
    iconName: "Shield" as const,
  },
  {
    title: "Painless Modern Treatment",
    description:
      "Topical numbing gel, ultra-fine needles, and digital intraoral scanners replace messy putty impressions.",
    iconName: "HeartHandshake" as const,
  },
  {
    title: "Zero-Cost EMI Options",
    description:
      "Split aligner, implant, and crown plans into 3 to 12 monthly instalments via UPI, cards, or Bajaj Finserv.",
    iconName: "CreditCard" as const,
  },
  {
    title: "Same-Day Appointments",
    description:
      "Reserved daily slots for toothaches, broken fillings, and urgent orthodontic wire adjustments.",
    iconName: "CalendarCheck" as const,
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  treatment: string;
  rating: number;
  quote: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Priya Nair",
    location: "Verified Patient",
    treatment: "Clear Aligners",
    rating: 5,
    quote:
      "I delayed fixing my front tooth gap for years because I didn't want metal braces at work. Dr. Aarav showed me a 3D preview on day one, and my aligners finished right on schedule.",
  },
  {
    id: "rev-2",
    name: "Rohan Deshmukh",
    location: "Verified Patient",
    treatment: "Root Canal & Crown",
    rating: 5,
    quote:
      "Walked in with severe molar pain at 11 AM and walked out completely relieved in one sitting. I genuinely did not feel the injection.",
  },
  {
    id: "rev-3",
    name: "Sneha Kulkarni",
    location: "Verified Patient",
    treatment: "Kids Dentistry",
    rating: 5,
    quote:
      "My 7-year-old was terrified of dentists after a bad experience elsewhere. The team explained every tool gently, and now he actually reminds me when his 6-month check-up is due.",
  },
  {
    id: "rev-4",
    name: "Vikramaditya Rao",
    location: "Verified Patient",
    treatment: "Dental Implant",
    rating: 5,
    quote:
      "Transparent pricing from the first consultation—no hidden lab charges later. My implant crown matches my natural teeth so closely I forget which side it is on.",
  },
  {
    id: "rev-5",
    name: "Ananya Chatterjee",
    location: "Verified Patient",
    treatment: "Teeth Whitening",
    rating: 5,
    quote:
      "Booked a session two weeks before my sister's wedding. Zero sensitivity afterwards, and the studio is spotless and calm.",
  },
  {
    id: "rev-6",
    name: "Karthik Subramanian",
    location: "Verified Patient",
    treatment: "Smile Makeover",
    rating: 5,
    quote:
      "Dr. Mehta takes time to listen instead of rushing you out in five minutes. The EMI option made getting my ceramic veneers completely manageable.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "How much does a first consultation cost, and are prices transparent?",
    answer:
      "A standard dental consultation with Dr. Aarav Mehta is ₹500, which is adjusted against your treatment if you begin the same week. You receive a written treatment plan with exact costs-including X-rays and crowns-before any procedure starts.",
  },
  {
    question: "Is a root canal or tooth extraction really painless?",
    answer:
      "Yes. We apply a flavoured numbing gel before using buffered local anaesthesia with ultra-fine needles, so you feel only gentle pressure-never sharp pain. Most root canals are completed in a single 45-minute visit.",
  },
  {
    question: "How long do braces or clear aligners take to show results?",
    answer:
      "Minor spacing or crowding with clear aligners typically takes 6 to 9 months, while comprehensive orthodontic correction takes 12 to 18 months. You will see noticeable movement within the first 8 weeks.",
  },
  {
    question: "Do you accept dental insurance or offer EMI payment plans?",
    answer:
      "We provide detailed GST-compliant invoices, clinical notes, and digital X-rays for smooth corporate health insurance reimbursement. For treatments above ₹10,000, we also offer 0% interest EMI plans over 3 to 12 months.",
  },
  {
    question: "Can I get a same-day appointment for a dental emergency?",
    answer:
      "Yes. We hold dedicated emergency slots every day for sudden toothaches, swelling, knocked-out teeth, or loose crowns. Message us on WhatsApp or call +91 98XXXXXXXX for priority same-day care.",
  },
  {
    question: "At what age should I bring my child for their first dental visit?",
    answer:
      "The Indian Dental Association recommends a first check-up by age 1 or within 6 months of the first tooth appearing. Early visits keep your child comfortable with the clinic and help prevent cavities with painless sealants.",
  },
];
