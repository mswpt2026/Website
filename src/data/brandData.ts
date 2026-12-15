export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  image: string;
  tag: string;
  duration: string;
  environment: string;
  idealFor: string;
  pillars: string[];
  deliverables: string[];
}

export interface TransformationCase {
  id: string;
  code: string;
  category: string;
  timeframe: string;
  focus: string;
  stage1Image: string;
  stage2Image: string;
  stage1Label: string;
  stage2Label: string;
  summary: string;
  protocolHighlights: string[];
  statusNote: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  programTrack: string;
  image: string;
  rating: number;
  verificationBadge: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  category: string;
  caption: string;
  aspect: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Instagram", href: "#instagram" },
  { label: "Contact", href: "#contact" },
] as const;

export const COACHING_BENEFITS = [
  {
    number: "01",
    title: "Personalized Coaching",
    subtitle: "Tailored to Your Goals.",
    detail:
      "Every training block, movement selection, and progression model is built around your biomechanics, schedule, and target physique.",
    icon: "target",
  },
  {
    number: "02",
    title: "Proven Training Methods",
    subtitle: "For Real Progress.",
    detail:
      "Evidence-based strength training, progressive overload, and structured conditioning with zero guesswork or gimmicks.",
    icon: "barbell",
  },
  {
    number: "03",
    title: "A Commitment to Success",
    subtitle: "Your Goals. Your Journey.",
    detail:
      "Direct accountability, precision technique refinement, and relentless support from day one until your standard is met.",
    icon: "shield",
  },
] as const;

export const TRAINING_PROGRAMS: ProgramItem[] = [
  {
    id: "personal-training",
    number: "01",
    title: "PERSONAL TRAINING",
    shortDescription: "One-on-one coaching tailored to individual goals.",
    image: "/images/program-personal.jpg",
    tag: "PRIVATE 1-ON-1 COACHING",
    duration: "Customized Training Cycles",
    environment: "In-Person Private Gym Sessions",
    idealFor:
      "Individuals seeking hands-on biomechanical cueing, real-time intensity management, and maximum session execution.",
    pillars: [
      "Full movement, posture & strength baseline assessment",
      "Hands-on technique mastery & progressive load tracking",
      "Tailored nutritional & recovery guidelines",
      "Direct session-by-session accountability with Coach Walid",
    ],
    deliverables: [
      "Dedicated 1-on-1 floor coaching",
      "Bespoke periodized training blueprint",
      "Bi-weekly body composition & strength review",
      "Priority scheduling & direct communication",
    ],
  },
  {
    id: "online-coaching",
    number: "02",
    title: "ONLINE COACHING",
    shortDescription: "Personalized remote fitness guidance.",
    image: "/images/program-online.jpg",
    tag: "GLOBAL REMOTE COACHING",
    duration: "Monthly & 12-Week Commitments",
    environment: "Train Anywhere Worldwide",
    idealFor:
      "Driven professionals and athletes who want Walid's exact programming structure, video form checks, and weekly adjustments from anywhere.",
    pillars: [
      "Custom training splits adapted to your available gym equipment",
      "Structured macronutrient & nutritional targets",
      "Comprehensive weekly check-ins & training adjustments",
      "Video technique reviews for key compound lifts",
    ],
    deliverables: [
      "Individualized training & progression log",
      "Nutrition & supplementation protocol",
      "Weekly performance audit with Walid",
      "Direct messaging access for ongoing support",
    ],
  },
  {
    id: "body-transformation",
    number: "03",
    title: "BODY TRANSFORMATION",
    shortDescription: "Structured programs for real, measurable progress.",
    image: "/images/program-transformation.jpg",
    tag: "COMPLETE PHYSIQUE ARCHITECTURE",
    duration: "12 to 16-Week Structured Phases",
    environment: "In-Person or Hybrid Coaching",
    idealFor:
      "Men and women ready to commit to a disciplined body recomposition, lean muscle hypertrophy, or decisive fat-loss phase.",
    pillars: [
      "Phased hypertrophy & metabolic conditioning architecture",
      "Precision caloric & macronutrient periodization",
      "Objective progress tracking via photos, measurements & lifts",
      "Mindset & daily habit alignment for sustainable discipline",
    ],
    deliverables: [
      "Phase-by-phase physique blueprint",
      "Metabolic & dietary adjustment checkpoints",
      "Lifestyle, sleep & recovery optimization",
      "Full accountability protocol from start to finish",
    ],
  },
  {
    id: "strength-conditioning",
    number: "04",
    title: "STRENGTH & CONDITIONING",
    shortDescription: "Develop strength, endurance, and athletic performance.",
    image: "/images/program-strength.jpg",
    tag: "ELITE ATHLETIC PERFORMANCE",
    duration: "8 to 16-Week Performance Blocks",
    environment: "Performance Facility / Hybrid",
    idealFor:
      "Lifters and athletes focused on raw force production, work capacity, explosive power, and resilient joint integrity.",
    pillars: [
      "Compound strength progression & force-velocity profiling",
      "Energy system conditioning & athletic work capacity",
      "Mobility, core bracing & structural balance",
      "Deload management & peak performance tapering",
    ],
    deliverables: [
      "Periodized strength & conditioning cycles",
      "Load, RPE & velocity progression standards",
      "Pre-hab & structural resilience warm-up protocols",
      "Performance benchmark testing",
    ],
  },
];

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: "case-01",
    code: "CLIENT RESULT 01",
    category: "LEAN MUSCLE & CORE DEFINITION",
    timeframe: "Structured Recomposition Protocol",
    focus: "Abdominal Definition & Upper-Body Muscularity",
    stage1Image: "/images/client-1-before.jpg",
    stage2Image: "/images/client-1-after.jpg",
    stage1Label: "BEFORE — DAY 1 BASELINE",
    stage2Label: "AFTER — LEAN DEFINITION",
    summary:
      "Structured progressive overload paired with precision macronutrient targets to strip away body fat while building dense shoulder, chest, and core muscularity.",
    protocolHighlights: [
      "Progressive Hypertrophy & Compound Strength Split",
      "Caloric & Protein Periodization for Lean Recomposition",
      "Weekly Check-Ins & Form Execution Audits with Walid",
    ],
    statusNote:
      "Verified Train With Walid Client Result — Authentic Before & After Progress.",
  },
  {
    id: "case-02",
    code: "CLIENT RESULT 02",
    category: "PHYSIQUE RECOMPOSITION & CONDITIONING",
    timeframe: "Dedicated Transformation Phase",
    focus: "Shredded Conditioning & Shoulder-to-Waist Ratio",
    stage1Image: "/images/client-2-before.jpg",
    stage2Image: "/images/client-2-after.jpg",
    stage1Label: "BEFORE — INITIAL ASSESSMENT",
    stage2Label: "AFTER — PEAK CONDITIONING",
    summary:
      "Relentless training intensity, disciplined nutritional compliance, and structured metabolic conditioning delivering deep core separation and athletic vascularity.",
    protocolHighlights: [
      "5-Day Specialized Hypertrophy & Metabolic Conditioning",
      "Strict Tempo Control & Progressive Load Tracking",
      "Daily Movement, Hydration & Recovery Accountability",
    ],
    statusNote:
      "Verified Train With Walid Client Result — Authentic Before & After Progress.",
  },
  {
    id: "case-03",
    code: "CLIENT RESULT 03",
    category: "BODY RECOMPOSITION & ATHLETIC SCULPTING",
    timeframe: "Personalized Coaching Cycle",
    focus: "Core Tightening, Lean Muscle Tone & Symmetry",
    stage1Image: "/images/client-3-before.jpg",
    stage2Image: "/images/client-3-after.jpg",
    stage1Label: "BEFORE — STARTING POINT",
    stage2Label: "AFTER — SCULPTED PHYSIQUE",
    summary:
      "Tailored resistance training combined with sustainable, high-protein nutrition to sculpt lean athletic tone across the core, shoulders, and lower body.",
    protocolHighlights: [
      "Full-Body Resistance & Targeted Glute/Core Sculpting",
      "Sustainable Macronutrient & Lifestyle Alignment",
      "Bi-Weekly Progress & Body Composition Checkpoints",
    ],
    statusNote:
      "Verified Train With Walid Client Result — Authentic Before & After Progress.",
  },
  {
    id: "case-04",
    code: "CLIENT RESULT 04",
    category: "TOTAL BODY TRANSFORMATION & FAT LOSS",
    timeframe: "Multi-Phase Coaching Journey",
    focus: "Decisive Fat Loss, Strength & Waistline Transformation",
    stage1Image: "/images/client-4-before.jpg",
    stage2Image: "/images/client-4-after.jpg",
    stage1Label: "BEFORE — PHASE I START",
    stage2Label: "AFTER — TOTAL TRANSFORMATION",
    summary:
      "Built on uncompromising consistency, smart strength progression, and structured habit accountability — proving what dedicated coaching achieves without shortcuts.",
    protocolHighlights: [
      "Phased Fat-Loss Nutrition & Metabolic Preservation",
      "Progressive Strength Training to Build Lean Definition",
      "Continuous 1-on-1 Coaching Support & Mindset Discipline",
    ],
    statusNote:
      "Verified Train With Walid Client Result — Authentic Before & After Progress.",
  },
  {
    id: "case-05",
    code: "CLIENT RESULT 05",
    category: "CORE TONING & PHYSIQUE REFINEMENT",
    timeframe: "Structured Coaching Block",
    focus: "Waistline Definition, Posture & Athletic Proportion",
    stage1Image: "/images/client-5-before.jpg",
    stage2Image: "/images/client-5-after.jpg",
    stage1Label: "BEFORE — BASELINE",
    stage2Label: "AFTER — ATHLETIC REFINEMENT",
    summary:
      "Individualized strength programming and consistent daily habits focused on tightening the midsection, improving posture, and building balanced athletic curves.",
    protocolHighlights: [
      "Customized Strength, Core Stability & Conditioning Split",
      "Balanced Nutrition Tailored for Energy & Lean Toning",
      "Weekly Accountability & Technique Progression",
    ],
    statusNote:
      "Verified Train With Walid Client Result — Authentic Before & After Progress.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "CONNECT",
    description: "Tell Walid about your goals.",
    detail:
      "Submit your consultation profile sharing your training background, schedule, and what you want to achieve.",
  },
  {
    number: "02",
    title: "BUILD YOUR PLAN",
    description: "Get a training approach tailored to your needs.",
    detail:
      "Walid designs a custom training and nutrition strategy structured around your physiology and lifestyle.",
  },
  {
    number: "03",
    title: "GET RESULTS",
    description: "Follow your program, track progress, and improve.",
    detail:
      "Execute with precision, review weekly benchmarks with Walid, and build lasting strength and physique results.",
  },
] as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testimonial-1",
    quote:
      "Training with Walid has completely changed my mindset and physique. The process is challenging, but the results are incredible.",
    clientName: "Featured Coaching Client",
    programTrack: "Personal Training & Body Transformation",
    image: "/images/program-personal.jpg",
    rating: 5,
    verificationBadge: "Official Editorial Preview • Client Feedback Slot",
  },
  {
    id: "testimonial-2",
    quote:
      "Every session has a clear purpose. There is no guesswork — just structured programming, strict technique, and real accountability that pushes you past your limits.",
    clientName: "1-on-1 Performance Client",
    programTrack: "Strength & Conditioning",
    image: "/images/ig-2.jpg",
    rating: 5,
    verificationBadge: "Official Editorial Preview • Client Feedback Slot",
  },
  {
    id: "testimonial-3",
    quote:
      "Walid's approach is built on discipline and consistency. Having a coach who genuinely invests in your progress makes all the difference in staying committed.",
    clientName: "Online Coaching Client",
    programTrack: "Online Coaching Program",
    image: "/images/program-online.jpg",
    rating: 5,
    verificationBadge: "Official Editorial Preview • Client Feedback Slot",
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "ig-1",
    image: "/images/ig-1.jpg",
    category: "STRENGTH TRAINING",
    caption:
      "Heavy compound execution. Precision in every rep. #TrainWithWalid",
    aspect: "square",
  },
  {
    id: "ig-2",
    image: "/images/ig-2.jpg",
    category: "PERFORMANCE CONDITIONING",
    caption:
      "No shortcuts. Just work. Discipline builds what motivation cannot.",
    aspect: "square",
  },
  {
    id: "ig-3",
    image: "/images/ig-3.jpg",
    category: "COACHING SESSIONS",
    caption:
      "1-on-1 personal training tailored to your exact biomechanics and goals.",
    aspect: "square",
  },
  {
    id: "ig-4",
    image: "/images/ig-4.jpg",
    category: "THE ENVIRONMENT",
    caption:
      "Focused atmosphere. Elite standards. Build your strongest self.",
    aspect: "square",
  },
  {
    id: "ig-5",
    image: "/images/ig-5.jpg",
    category: "ATHLETIC DEVELOPMENT",
    caption:
      "Smart programming + relentless consistency = undeniable progress.",
    aspect: "square",
  },
  {
    id: "ig-6",
    image: "/images/ig-6.jpg",
    category: "PHYSIQUE PROGRESS",
    caption:
      "Every rep tracked. Every phase earned. Follow the journey @trainwithwalid.",
    aspect: "square",
  },
];

