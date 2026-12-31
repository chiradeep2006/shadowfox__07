// All client content strictly sourced from the official ShadowFox Advanced Task Brief:
// "Sakthi Dental Clinic Client Project Description"

export const CLINIC_INFO = {
  name: "Sakthi Dental Clinic",
  shortName: "Sakthi Dental",
  tagline: "Specialized Dental Care for Women, Children & Families",
  city: "Hosur, Tamil Nadu",
  established: 2004,
  address: "B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India",
  email: "info@sakthidentalclinic.in",
  phones: ["+91 9862890897", "+91 9363298118"],
  phonesHref: ["tel:+919862890897", "tel:+919363298118"],
  // Exact strings preserved from their respective brief sections:
  amenitiesHours: "Doctors available daily (9 AM - 9 PM)",
  contactTimings: "Sunday to Saturday: 9am to 7pm",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=B2%2F8%2C+SBM+Layout%2C+Anthivadi%2C+Hosur%2C+Tamil+Nadu+635109%2C+India",
};

export const WHY_CHOOSE_PILLARS = [
  {
    id: "all-in-one",
    index: "01",
    title: "All-in-One Care",
    description:
      "From general dentistry to specialized treatments, everything under one roof.",
    detail: "Preventive, pediatric, cosmetic, restorative, orthodontic, laser, and implant care in one serene Hosur clinic.",
    icon: "Layers",
    tone: "lavender",
  },
  {
    id: "experienced-doctors",
    index: "02",
    title: "Experienced Doctors",
    description:
      "Our dentists are professionally trained and committed to personalized patient care.",
    detail: "Led by Dr. Anupriya with over 20 years of clinical expertise and a 9-specialist collaborative team.",
    icon: "Stethoscope",
    tone: "ice",
  },
  {
    id: "patient-centric",
    index: "03",
    title: "Patient-Centric Approach",
    description:
      "We prioritize comfort, safety, and transparency in every treatment we offer.",
    detail: "Every step is explained gently so women, children, and senior citizens always feel heard and unhurried.",
    icon: "HeartHandshake",
    tone: "blush",
  },
  {
    id: "technology-driven",
    index: "04",
    title: "Technology-Driven Services",
    description:
      "Modern tools and equipment ensure precision and safety.",
    detail: "Including modern LASER dentistry, biocompatible titanium implants, and custom clear aligner workflows.",
    icon: "Sparkles",
    tone: "surface",
  },
];

// Core 6 services highlighted on Home Page (verbatim short descriptions from brief)
export const CORE_TREATMENT_IDS = [
  "tooth-extraction",
  "complete-denture",
  "tooth-filling",
  "teeth-cleaning",
  "bleaching",
  "orthodontic-braces",
];

// All 15 treatments from the official brief (full descriptions preserved verbatim)
export const TREATMENTS = [
  {
    id: "teeth-cleaning",
    title: "Teeth Cleaning & Scaling",
    homeTitle: "Teeth Cleaning or Scaling",
    shortDesc: "Preventive care to remove plaque and protect gums.",
    category: "Preventive",
    icon: "Droplets",
    accent: "ice",
    isCore: true,
    fullDesc:
      "At Sakthi Dental Clinic, we offer advanced, non-surgical gum care using modern LASER technology for precise and effective treatment. Whether you're dealing with early signs of gum disease or a more advanced condition, our skilled professionals ensure thorough cleaning to restore gum health. Scaling is advised for moderate cases to remove plaque and tartar buildup, while more severe periodontal issues may require deep cleaning procedures like root planing, supported by LASER treatment. This approach not only treats existing problems but also serves as a crucial preparatory step before any surgical intervention.",
  },
  {
    id: "tooth-filling",
    title: "Tooth Filling",
    homeTitle: "Tooth Filling",
    shortDesc: "Composite fillings for cavity treatment and tooth restoration.",
    category: "Restorative",
    icon: "ShieldCheck",
    accent: "lavender",
    isCore: true,
    fullDesc:
      "At Sakthi Dental Clinic, we specialize in restoring smiles through expert tooth filling services. Whether tooth damage is caused by cavities, trauma, or wear from habits like teeth grinding or nail-biting, our team uses high-quality materials and the latest techniques to repair and protect your teeth. We focus on sealing gaps effectively to prevent future decay and ensure long-term oral health. Our goal is to preserve your natural tooth structure while enhancing both function and appearance, giving you a healthier, more confident smile.",
  },
  {
    id: "tooth-extraction",
    title: "Tooth Extraction",
    homeTitle: "Tooth Extraction",
    shortDesc: "Safe and painless removal of impacted or decayed teeth.",
    category: "Surgical",
    icon: "HeartPulse",
    accent: "blush",
    isCore: true,
    fullDesc:
      "When a tooth is beyond repair, Sakthi Dental Clinic ensures that the extraction process is handled with the utmost care and comfort. Our experienced dental team evaluates every option before recommending removal, but when necessary, we perform extractions using gentle techniques to minimize discomfort. We prioritize creating a stress-free environment, explaining each step to our patients. Your health and comfort are always our focus, and we aim to make tooth extraction as smooth and painless as possible, supporting you through every stage of recovery.",
  },
  {
    id: "complete-denture",
    title: "Artificial Complete Denture",
    homeTitle: "Artificial Complete Denture",
    shortDesc: "Full mouth replacement to restore confidence and function.",
    category: "Restorative",
    icon: "Smile",
    accent: "lavender",
    isCore: true,
    fullDesc:
      "At Sakthi Dental Clinic, we craft high-quality complete dentures to restore both function and aesthetics for patients with missing teeth. Our dentures are designed with precision using durable materials, providing a natural look and a comfortable fit. Whether you're replacing several teeth or a full arch, our customized solutions help you regain confidence and improve daily functionality. We focus on delivering practical, long-lasting dentures that enhance your smile and overall oral health.",
  },
  {
    id: "bleaching",
    title: "Teeth Whitening (Bleaching)",
    homeTitle: "Bleaching",
    shortDesc: "Cosmetic whitening treatments for a brighter smile.",
    category: "Cosmetic",
    icon: "Sun",
    accent: "blush",
    isCore: true,
    fullDesc:
      "Brighten your smile with professional teeth whitening services at Sakthi Dental Clinic. We treat both external and internal stains, using safe bleaching agents to lighten your teeth by several shades. Whether addressing discoloration from food, beverages, or age, our whitening treatments restore your smile's natural radiance and boost your confidence.",
  },
  {
    id: "orthodontic-braces",
    title: "Orthodontic Braces",
    homeTitle: "Orthodontic Treatment",
    shortDesc: "Braces and aligners to straighten and align teeth.",
    category: "Orthodontics",
    icon: "AlignCenter",
    accent: "ice",
    isCore: true,
    fullDesc:
      "Correct misaligned teeth with customized orthodontic treatments at Sakthi Dental Clinic. We offer a variety of braces, metal, ceramic, or lingual, to suit your preferences. Our goal is to achieve improved alignment, better bite function, and a confident, harmonious smile.",
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    homeTitle: "Dental Implants",
    shortDesc: "Biocompatible titanium roots for stable, natural-looking tooth replacement.",
    category: "Restorative",
    icon: "Anchor",
    accent: "ice",
    isCore: false,
    fullDesc:
      "Dental implants at Sakthi Dental Clinic offer a modern and reliable solution for replacing missing teeth. Using biocompatible materials like titanium, we securely place artificial roots into the jawbone, creating a stable foundation for prosthetic teeth. Our advanced implant procedures restore both the appearance and strength of your smile, ensuring a natural feel and long-lasting results. Trust our experienced team to help you regain optimal oral function and confidence with cutting-edge implant technology.",
  },
  {
    id: "laser-dentistry",
    title: "Laser Dentistry",
    homeTitle: "Laser Dentistry",
    shortDesc: "Precise, minimally invasive laser procedures for faster healing.",
    category: "Preventive",
    icon: "Zap",
    accent: "lavender",
    isCore: false,
    fullDesc:
      "At Sakthi Dental Clinic, we utilize advanced laser technology to perform precise, minimally invasive dental treatments. From soft tissue surgeries to gum care, laser procedures offer faster healing, reduced discomfort, and enhanced accuracy. Whether you're undergoing gum reshaping or other corrective treatments, our state-of-the-art laser equipment ensures efficient, safe, and comfortable care tailored to your needs.",
  },
  {
    id: "root-canal",
    title: "Root Canal Therapy",
    homeTitle: "Root Canal Therapy",
    shortDesc: "Relieve infection and pain while preserving your natural tooth.",
    category: "Restorative",
    icon: "ShieldPlus",
    accent: "blush",
    isCore: false,
    fullDesc:
      "When tooth infections reach deep into the pulp, root canal treatment becomes essential. At Sakthi Dental Clinic, we carefully remove infected tissue, clean the area thoroughly, and seal the tooth to prevent future issues. Our focus is on relieving pain, eliminating infection, and preserving your natural tooth structure for long-term dental health.",
  },
  {
    id: "wisdom-tooth",
    title: "Wisdom Tooth Extraction",
    homeTitle: "Wisdom Tooth Extraction",
    shortDesc: "Gentle removal of impacted wisdom teeth with attentive recovery care.",
    category: "Surgical",
    icon: "Scissors",
    accent: "ice",
    isCore: false,
    fullDesc:
      "If impacted or problematic, wisdom teeth can cause discomfort and oral health risks. At Sakthi Dental Clinic, we specialize in gentle and effective wisdom tooth removal, using modern techniques and anesthesia options to ensure a smooth, pain-free experience. We also provide comprehensive post-operative care to support quick recovery and lasting comfort.",
  },
  {
    id: "fixed-bridge",
    title: "Fixed Partial Denture (Bridge)",
    homeTitle: "Fixed Partial Denture (Bridge)",
    shortDesc: "Custom dental bridges anchored securely for chewing comfort and stability.",
    category: "Restorative",
    icon: "Link2",
    accent: "lavender",
    isCore: false,
    fullDesc:
      "Our expertly crafted fixed partial dentures offer a secure solution for replacing missing teeth by anchoring prosthetic teeth to adjacent natural teeth or implants. At Sakthi Dental Clinic, we focus on custom-made dental bridges that restore your smile’s appearance while improving chewing function and maintaining oral stability.",
  },
  {
    id: "veneers",
    title: "Veneers",
    homeTitle: "Veneers",
    shortDesc: "Thin custom-made shells to refine chips, gaps, and discoloration.",
    category: "Cosmetic",
    icon: "Gem",
    accent: "blush",
    isCore: false,
    fullDesc:
      "Transform your smile with dental veneers, thin, custom-made shells designed to cover imperfections such as chips, gaps, or discoloration. At Sakthi Dental Clinic, we offer high-quality veneers that enhance your teeth’s appearance, giving you a flawless and natural-looking smile.",
  },
  {
    id: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    homeTitle: "Pediatric Dentistry",
    shortDesc: "Gentle, welcoming dental care designed especially for children.",
    category: "Pediatric",
    icon: "Baby",
    accent: "blush",
    isCore: false,
    fullDesc:
      "At Sakthi Dental Clinic, we provide gentle and comprehensive dental care for children. Our friendly team creates a welcoming environment, ensuring young patients feel safe and comfortable during their visits. From routine check-ups to preventive treatments, we focus on building healthy dental habits for a lifetime of bright smiles.",
  },
  {
    id: "flap-surgery",
    title: "Flap Surgery",
    homeTitle: "Flap Surgery",
    shortDesc: "Specialized periodontal care for advanced gum health restoration.",
    category: "Surgical",
    icon: "Activity",
    accent: "ice",
    isCore: false,
    fullDesc:
      "For advanced gum disease, flap surgery may be necessary. Our skilled team at Sakthi Dental Clinic performs this procedure by lifting the gum tissue to remove deep-seated plaque and bacteria, then repositioning it for optimal healing. This treatment helps prevent further periodontal issues and supports gum health.",
  },
  {
    id: "clear-aligners",
    title: "Clear Aligners",
    homeTitle: "Clear Aligners",
    shortDesc: "Discreet, transparent removable trays for comfortable teeth alignment.",
    category: "Orthodontics",
    icon: "Scan",
    accent: "lavender",
    isCore: false,
    fullDesc:
      "For a discreet alternative to traditional braces, Sakthi Dental Clinic offers clear aligners. These transparent, removable trays gradually shift your teeth into perfect alignment, providing comfort and flexibility throughout your orthodontic journey.",
  },
];

export const TREATMENT_CATEGORIES = [
  "All",
  "Preventive",
  "Restorative",
  "Cosmetic",
  "Orthodontics",
  "Pediatric",
  "Surgical",
];

// All 9 doctors from the official brief (exact names & roles preserved verbatim)
export const DOCTORS = [
  {
    name: "Dr. Anupriya",
    role: "Founder",
    initials: "DA",
    featured: true,
    note: "Over 20 years of expertise · Graduated 2000 · Established Sakthi Dental Clinic in 2004",
  },
  {
    name: "Dr. Ananya Iyer",
    role: "Prosthodontist",
    initials: "AI",
    featured: false,
    note: "Specializes in dentures, bridges, and functional smile restoration.",
  },
  {
    name: "Dr. Meera Subramanian",
    role: "Endodontist",
    initials: "MS",
    featured: false,
    note: "Focused on gentle root canal therapy and preserving natural teeth.",
  },
  {
    name: "Dr. Arvind Kumar",
    role: "Dental Surgeon",
    initials: "AK",
    featured: false,
    note: "Comprehensive general dentistry and personalized patient care.",
  },
  {
    name: "Dr. Sneha N",
    role: "Orthodontist",
    initials: "SN",
    featured: false,
    note: "Customized metal, ceramic, and lingual braces for teens and adults.",
  },
  {
    name: "Dr. Srinivas Rohit Ramanujam",
    role: "Implantologist",
    initials: "SR",
    featured: false,
    note: "Modern titanium dental implant planning and restoration.",
  },
  {
    name: "Dr. Balu",
    role: "Laser Surgeon",
    initials: "DB",
    featured: false,
    note: "Minimally invasive LASER dentistry and soft tissue gum procedures.",
  },
  {
    name: "Dr. Vikram Raj Kishore",
    role: "Aligners Partner",
    initials: "VR",
    featured: false,
    note: "Transparent, removable clear aligner treatment planning.",
  },
  {
    name: "Dr. Ajay Jumar",
    role: "Oral & Maxillofacial Surgeon",
    initials: "AJ",
    featured: false,
    note: "Gentle impacted wisdom tooth and specialized oral surgery.",
  },
];

// All 3 authentic testimonials from the official brief (exact wording)
export const TESTIMONIALS = [
  {
    id: "revathi",
    quote:
      "Their attention to detail is outstanding. My daughter needed braces and the entire process from consultation to regular follow ups has been so smooth. Really grateful for their care.",
    author: "Mrs. Revathi S.",
    context: "Parent · Daughter's Braces Care",
    rating: 5,
  },
  {
    id: "manisha",
    quote:
      "The doctors are extremely kind and attentive. My braces treatment is progressing really well. 5/5.",
    author: "Manisha M",
    context: "Orthodontic Braces Patient",
    rating: 5,
  },
  {
    id: "arun",
    quote:
      "I got my teeth cleaned and whitened here, and the results were amazing. The staff is so humble and professional. I’ve recommended Sakthi Dental Clinic to my entire family.",
    author: "Mr. Arun Kumar",
    context: "Cleaning, Whitening & Family Care",
    rating: 5,
  },
];

// All 5 clinic facilities / amenities from the official brief
export const AMENITIES = [
  {
    id: "location",
    title: "Convenient central location",
    detail: "Easily reachable at SBM Layout, Anthivadi, Hosur.",
    icon: "MapPin",
  },
  {
    id: "parking",
    title: "Hassle-free parking",
    detail: "Dedicated parking convenience for families and senior visitors.",
    icon: "Car",
  },
  {
    id: "hours",
    title: "Doctors available daily (9 AM - 9 PM)",
    detail: "Flexible everyday availability to suit school and work schedules.",
    icon: "Clock",
  },
  {
    id: "pickup",
    title: "Pickup & drop-off support",
    detail: "Assisted local transportation support for patients who need it.",
    icon: "Navigation",
  },
  {
    id: "wheelchair",
    title: "Wheelchair access",
    detail: "Barrier-free entry designed for seniors and mobility comfort.",
    icon: "Accessibility",
  },
];

// Explicitly labelled illustrative reference guide — NOT official Sakthi Dental Clinic prices
export const ILLUSTRATIVE_CARE_TIERS = [
  {
    id: "preventive",
    label: "Consultation & Preventive",
    title: "Routine Check-up & Gum Care",
    sampleRange: "₹300 – ₹1,800",
    cadence: "Illustrative range per visit",
    description:
      "Structured for first-time consultations, children's preventive visits, and routine teeth cleaning or scaling.",
    includes: [
      "Comprehensive oral health consultation",
      "Teeth cleaning & scaling evaluation",
      "Pediatric check-up & hygiene guidance",
      "Personalized treatment roadmap",
    ],
    accent: "ice",
    ctaLabel: "Book a Consultation",
  },
  {
    id: "restorative",
    label: "Restorative & Comfort",
    title: "Fillings, Root Canal & Repairs",
    sampleRange: "₹1,200 – ₹8,500",
    cadence: "Illustrative range per tooth",
    description:
      "Reference band covering composite fillings, gentle extractions, root canal therapy, and crown guidance.",
    includes: [
      "Tooth-colored composite fillings",
      "Gentle tooth or wisdom tooth extraction",
      "Root canal therapy assessment",
      "Post-treatment recovery follow-up",
    ],
    accent: "primary",
    highlighted: true,
    ctaLabel: "Fix an Appointment",
  },
  {
    id: "smile-specialty",
    label: "Orthodontics & Smile Care",
    title: "Braces, Aligners & Implants",
    sampleRange: "₹25,000+",
    cadence: "Illustrative phased care plan",
    description:
      "Long-term smile solutions including metal/ceramic braces, clear aligners, veneers, complete dentures, and implants.",
    includes: [
      "Metal, ceramic & lingual braces planning",
      "Clear aligner smile assessment",
      "Artificial complete dentures & bridges",
      "Titanium dental implant consultation",
    ],
    accent: "blush",
    ctaLabel: "Request Care Plan",
  },
];

// All 14 FAQs from the official brief (exact Q&A preserved)
export const FAQS = [
  {
    id: 1,
    category: "Pain & Emergency",
    question: "Can medication completely relieve tooth pain?",
    answer:
      "Not entirely. While medications may offer short-term relief, long-lasting relief requires identifying and treating the root cause of the pain through professional dental care.",
  },
  {
    id: 2,
    category: "Preventive Care",
    question: "Does teeth scaling cause enamel damage, sensitivity, or gaps between teeth?",
    answer:
      "No. Scaling safely removes plaque and tartar from teeth and below the gum line. It doesn’t damage enamel or create gaps. Some temporary sensitivity may occur, but it usually subsides as gums heal and reattach to the teeth.",
  },
  {
    id: 3,
    category: "Cosmetic Care",
    question: "Can fluorosis stains be removed through scaling?",
    answer:
      "Scaling can remove surface (extrinsic) stains but not fluorosis, which is an internal (intrinsic) stain. Fluorosis may require treatments like bleaching, veneers, or crowns for cosmetic improvement.",
  },
  {
    id: 4,
    category: "Restorative Care",
    question: "Can painful teeth be treated with fillings?",
    answer:
      "Not always. If the cavity has reached the pulp, the innermost layer of the tooth, simple filling won’t help. In such cases, root canal treatment or tooth extraction might be necessary. Fillings are effective only when the damage is limited to the outer layers (enamel and dentin).",
  },
  {
    id: 5,
    category: "Restorative Care",
    question: "Is placing a cap or crown necessary after root canal treatment (RCT)?",
    answer:
      "Yes. A crown is recommended after RCT to protect the treated tooth, which may be weaker due to decay. It prevents fractures and adds durability, especially during chewing.",
  },
  {
    id: 6,
    category: "Children & Braces",
    question: "Can milk teeth need root canal treatment (RCT)?",
    answer:
      "Yes. If a milk tooth has a deep cavity and is likely to remain in the mouth for some time, an RCT can preserve it and prevent infection or early loss.",
  },
  {
    id: 7,
    category: "Preventive Care",
    question: "How can I maintain good oral hygiene?",
    answer:
      "Brush your teeth twice daily with proper technique, rinse after meals, floss regularly, and schedule routine check-ups with your dentist to maintain healthy teeth and gums.",
  },
  {
    id: 8,
    category: "Children & Braces",
    question: "What is the best age to get braces?",
    answer:
      "Braces are most effective between ages 12 and 14, when the jaw and teeth are still developing. However, some cases may benefit from earlier intervention depending on the condition.",
  },
  {
    id: 9,
    category: "Pain & Emergency",
    question: "Do all wisdom teeth need to be removed?",
    answer:
      "No. Wisdom teeth only require removal if they are impacted, infected, or causing pain due to crowding or damage to adjacent teeth.",
  },
  {
    id: 10,
    category: "Restorative Care",
    question: "Is it important to replace missing teeth after extraction?",
    answer:
      "Yes. Replacing extracted teeth helps maintain proper bite alignment and prevents adjacent teeth from shifting, which can affect chewing and overall oral function.",
  },
  {
    id: 11,
    category: "Restorative Care",
    question: "What are the benefits of dental implants?",
    answer:
      "Dental implants restore both the appearance and functionality of missing teeth. They provide a stable, natural-looking solution that can improve confidence and overall quality of life.",
  },
  {
    id: 12,
    category: "Preventive Care",
    question: "Which type of toothbrush and toothpaste should I use?",
    answer:
      "Use a soft or medium-bristled toothbrush with a small head for better reach. Choose a non-abrasive fluoride toothpaste and replace your toothbrush every three months for optimal hygiene.",
  },
  {
    id: 13,
    category: "Pain & Emergency",
    question: "What causes tooth sensitivity?",
    answer:
      "Tooth sensitivity can result from enamel wear (due to attrition or abrasion), tooth decay, exposed tooth roots, or hairline cracks in the teeth.",
  },
  {
    id: 14,
    category: "Preventive Care",
    question: "How often should I see a dentist?",
    answer:
      "Visiting your dentist every six months is recommended for routine check-ups, professional cleaning, and preventive care to maintain good oral health.",
  },
];

export const FAQ_CATEGORIES = [
  "All",
  "Preventive Care",
  "Children & Braces",
  "Restorative Care",
  "Pain & Emergency",
  "Cosmetic Care",
];

// Full verbatim Privacy Policy from the official brief
export const PRIVACY_SECTIONS = [
  {
    number: "1",
    title: "Information We Collect",
    content: [
      "We may collect personal identification information from users in several ways, including when users:",
    ],
    bullets: [
      "Visit our website",
      "Fill out forms (e.g contact or appointment requests)",
      "Engage with features, services, or resources on our site",
    ],
    secondaryText: "Types of information we may collect include:",
    secondaryBullets: ["Name", "Email address", "Phone number"],
    closing: [
      "Users can visit our site anonymously. We only collect personal data when it is voluntarily submitted by users. Refusing to provide certain personal information may limit access to some site features or services.",
      "We may also gather non-personal identification information, such as: Browser type, Device details, Operating system, Internet service provider, and Technical data related to user interaction with the site.",
    ],
  },
  {
    number: "2",
    title: "Cookies",
    content: [
      "Our website may use “cookies” to enhance the user experience. Cookies are small files stored on a user’s device for record-keeping purposes and to track preferences or site activity.",
      "Users can set their browser to refuse cookies or alert them when cookies are being used. Please note that disabling cookies may affect some site functionality.",
    ],
  },
  {
    number: "3",
    title: "How We Use Your Information",
    content: ["Collected information may be used for the following purposes:"],
    bullets: [
      "To operate and manage the website: Ensuring content displays properly and services run smoothly.",
      "To improve customer service: Helping us respond to inquiries more efficiently.",
      "To enhance the website experience: Feedback provided may help us improve content, usability, and performance.",
      "To communicate via email: We may use the email address to respond to inquiries, appointments, or service updates.",
    ],
  },
  {
    number: "4",
    title: "Data Security",
    content: [
      "We implement appropriate security measures for data collection, storage, and processing to safeguard your personal information from unauthorized access, alteration, or destruction.",
    ],
  },
  {
    number: "5",
    title: "Information Sharing",
    content: [
      "We do not sell, trade, or rent personal identification information to third parties.",
      "We may share general demographic data (not linked to any personal information) with trusted partners or affiliates to improve service delivery and site performance.",
    ],
  },
  {
    number: "6",
    title: "Children’s Privacy",
    content: [
      "In compliance with the Children’s Online Privacy Protection Act (COPPA), we do not knowingly collect any personal information from children under the age of 13. Our site is not intended to attract users below this age group.",
    ],
  },
  {
    number: "7",
    title: "Changes to This Policy",
    content: [
      "Sakthi Dental Clinic may update this Privacy Policy from time to time. We encourage users to review this page periodically to stay informed about how we protect your information.",
    ],
  },
  {
    number: "8",
    title: "Acceptance of Terms",
    content: [
      "By using this website, you agree to this policy. If you do not accept our Privacy Policy, please do not use our website.",
      "Continued use of the site following any updates will be deemed as your acceptance of the revised policy.",
    ],
  },
  {
    number: "9",
    title: "Contact Us",
    content: [
      "If you have any questions about this Privacy Policy or your interactions with our site, please contact us:",
    ],
    contactDetails: true,
  },
];

export const ABOUT_STORY = {
  heading: "Get to Know Dr. Anupriya",
  subheading: "Your Trusted Partner in Dental Care",
  paragraphs: [
    "Bringing over 20 years of expertise, Dr. Anupriya stands as a leading figure in modern dentistry at Hosur. She began her professional journey after graduating in 2000. Her passion for delivering exceptional dental care was further nurtured during six impactful years at Mathura Clinic, where she refined her clinical skills and deepened her commitment to patient wellbeing.",
    "In 2004, Dr. Anupriya established Sakthi Dental Clinic in Hosur with a clear vision to make high-quality dental care accessible to all. Her dedication extends beyond private practice, reflected in her long-standing service with the Primary Health Center at Chandara Hospital, where she has been a trusted dental consultant for over a decade.",
    "At Sakthi Dental Clinic, we believe that a healthy smile is a gateway to confidence and wellbeing. Our clinic blends advanced dental technology with a warm, patient-friendly environment to ensure every visit is comfortable and stress-free. From routine check-ups to specialized treatments, we prioritize personalized care tailored to your unique dental needs.",
    "Whether you're looking for preventive care, cosmetic enhancements, or restorative solutions, Dr. Anupriya and her team are committed to delivering excellence at every step. Because here, your smile isn’t just treated it’s celebrated.",
  ],
  mission:
    "At Sakthi Dental Clinic, our mission is to redefine oral healthcare by delivering personalized, compassionate, and advanced dental services. We are committed to creating a welcoming environment where patients feel comfortable and confident in taking charge of their dental health. By integrating state-of-the-art technology with patient-centric care, we ensure that every treatment enhances not only your smile but also your overall well-being. Continuous learning and innovation drive us to provide comprehensive solutions, from preventive care to complex dental procedures, all designed to promote long-lasting oral health.",
  vision:
    "Our vision is to be a leading force in modern dentistry, known for setting new standards in patient care, innovation, and community engagement. At Sakthi Dental Clinic, we believe that building trust, encouraging preventive practices, and fostering a culture of excellence are key to making a lasting impact. We aspire to not only deliver exceptional dental outcomes but also to contribute positively to the community through awareness initiatives and outreach programs. With a focus on holistic care and a passion for brightening lives, we are dedicated to ensuring that every smile we treat reflects confidence, health, and happiness.",
};
