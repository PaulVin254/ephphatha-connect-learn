export interface KslGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface KslGuide {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  heroImage: string;
  heroAlt: string;
  intro: string;
  sections: KslGuideSection[];
  keyTakeaways: string[];
}

export const KSL_GUIDES: KslGuide[] = [
  {
    slug: "beginners-guide-kenyan-sign-language",
    title:
      "Beginner's Guide to Kenyan Sign Language (KSL): Alphabet, Grammar & Deaf Etiquette",
    metaTitle:
      "Beginner's Guide to Kenyan Sign Language (KSL): How to Start Learning",
    description:
      "Everything a beginner needs to know about Kenyan Sign Language (KSL) — how KSL differs from ASL, facial expressions, basic Deaf etiquette, and how to try 3 free KSL classes in Kenya.",
    category: "KSL Fundamentals",
    readTime: "6 min read",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    heroImage: "/sign-language-students.jpg",
    heroAlt:
      "Beginner students practicing Kenyan Sign Language at Ephphatha Sign Language School",
    intro:
      "Kenyan Sign Language (KSL) is an official language recognized under Article 7(3)(b) of the Constitution of Kenya. Whether you want to communicate with Deaf colleagues, family members, church congregants, or hospital patients, starting with authentic KSL grammar and Deaf culture saves months of unlearning bad habits.",
    sections: [
      {
        heading: "1. KSL Is Not Signed English (and Not Identical to ASL)",
        paragraphs: [
          "One of the biggest surprises for new learners is that Kenyan Sign Language has its own grammar, word order, and idioms. While KSL shares a one-handed fingerspelling alphabet similar to American Sign Language (ASL), its everyday vocabulary, regional Kenyan signs, and sentence structure belong uniquely to Kenya's Deaf community.",
          "In English you might say, 'I went to Nairobi yesterday.' In natural KSL, time comes first and unnecessary linking words drop away: 'YESTERDAY / NAIROBI / ME GO.' Learning directly from native Deaf instructors helps you absorb this natural rhythm from week one instead of translating word-for-word.",
        ],
      },
      {
        heading: "2. The Five Parameters of Every KSL Sign",
        paragraphs: [
          "Every Kenyan Sign Language sign combines five building blocks. Changing even one changes the meaning completely:",
        ],
        bullets: [
          "Handshape — the shape your fingers form (e.g., flat hand, fist, or letters from the KSL manual alphabet).",
          "Location — where the sign is made on or around the body (forehead, chin, chest, or neutral signing space).",
          "Movement — the direction, speed, and repetition of your hands.",
          "Palm orientation — whether your palm faces inward, outward, up, or down.",
          "Non-Manual Markers (NMMs) — eyebrow raises, head shakes, shoulder shifts, and mouth morphemes that act as tone of voice and punctuation.",
        ],
      },
      {
        heading: "3. Essential Deaf Culture & Etiquette in Kenya",
        paragraphs: [
          "Language and culture are inseparable in the Deaf community. Before your first real conversation with a Deaf person in Kenya, keep these simple etiquette rules in mind:",
        ],
        bullets: [
          "Maintain comfortable eye contact while signing — looking away signals that you have stopped listening.",
          "Get attention respectfully with a gentle tap on the shoulder, a light wave in their line of sight, or flickering a room light in a group setting.",
          "Never grab or hold a Deaf person's hands while they are signing — that is the equivalent of covering a speaking person's mouth.",
          "Always say 'Deaf person' or 'Hard of Hearing' rather than outdated terms like 'deaf and dumb' or 'hearing impaired.'",
        ],
      },
      {
        heading: "4. How to Go From Zero to Conversational in 90 Days",
        paragraphs: [
          "Apps and YouTube clips are useful for reviewing vocabulary, but real fluency requires live feedback on your handshape, speed, and facial expressions. At Ephphatha Sign Language School, our Level 1 Foundation course runs for 3 months either live online (Wednesdays & Fridays, 8:00–9:00 PM EAT) or in person every Sunday (2:00–4:00 PM) at Woodley Community Center, Adams Arcade, Nairobi.",
          "Best of all, you can attend your first 3 classes completely FREE with zero upfront payment so you experience authentic Deaf-led instruction before committing.",
        ],
      },
    ],
    keyTakeaways: [
      "Kenyan Sign Language (KSL) is a constitutionally recognized language with its own grammar — not signed English.",
      "Facial expressions (Non-Manual Markers) carry grammar and emotion just as much as hand movements.",
      "Live practice with native Deaf instructors builds conversational confidence far faster than memorizing isolated video clips.",
    ],
  },
  {
    slug: "ksl-course-fees-intakes-kenya",
    title:
      "Kenyan Sign Language Course Fees, Levels & Intakes in Kenya (Complete Guide)",
    metaTitle:
      "KSL Course Fees, Levels & Intakes in Kenya (2026–2027 Complete Guide)",
    description:
      "Transparent breakdown of Kenyan Sign Language (KSL) course fees in Kenya — Level 1 (KES 10,000), Level 2 (KES 9,500), Level 3 (KES 9,500), Attachment (KES 6,500), plus January, May & September intake dates.",
    category: "Fees & Admissions",
    readTime: "5 min read",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    heroImage: "/class-ongoing.JPG",
    heroAlt:
      "KSL classroom session in Nairobi during a 3-month term at Ephphatha Sign Language School",
    intro:
      "Comparing sign language schools in Kenya can be frustrating when fees, class durations, and schedules are hidden behind endless phone calls. Here is a clear, transparent breakdown of how KSL training levels work, what you should expect to pay per 3-month term, and how to pick the right learning mode.",
    sections: [
      {
        heading: "1. Standard KSL Progression: Levels 1, 2, 3 & Attachment",
        paragraphs: [
          "Structured Kenyan Sign Language training follows a progressive 3-level pathway followed by hands-on community attachment. Each level runs for a 3-month term so students build real muscle memory rather than cramming signs for a single weekend:",
        ],
        bullets: [
          "Level 1 — Foundation KSL (KES 10,000 / 3-month term): Manual alphabet, numbers, everyday greetings, family, time, basic sentence structure, and Deaf culture fundamentals.",
          "Level 2 — Conversational KSL (KES 9,500 / 3-month term): Storytelling, workplace & healthcare vocabulary, receptive fluency (understanding Deaf signers at natural speed), and expressive grammar.",
          "Level 3 — Advanced KSL (KES 9,500 / 3-month term): Complex discourse, abstract concepts, religious/corporate/civic topics, and foundations of interpretation.",
          "Community Attachment (KES 6,500): Supervised real-world immersion within the Woodley Deaf Community so you transition smoothly from classroom signing to natural Deaf-led spaces.",
        ],
      },
      {
        heading: "2. Online vs. In-Person Fees & Schedules",
        paragraphs: [
          "At Ephphatha Sign Language School, tuition fees are identical whether you study online or in person in Nairobi — ensuring learners across Mombasa, Kisumu, Nakuru, Eldoret, and the Kenyan diaspora have equal access to native Deaf instructors.",
          "Live online classes run in the evening from 8:00 PM to 9:00 PM EAT (Level 1: Wed & Fri; Level 2: Tue & Sat; Level 3: Mon & Thu). In-person sessions run every Sunday from 2:00 PM to 4:00 PM at Woodley Community Center, Adams Arcade, Ngong Road, Nairobi.",
        ],
      },
      {
        heading: "3. Annual Intake Periods in Kenya",
        paragraphs: [
          "Ephphatha runs three structured intakes every year: January, May, and September. Joining at the start of an intake ensures you move together with a cohort at your exact level, with small class sizes for direct camera or in-room feedback.",
          "Before paying a single shilling, you can claim 3 FREE trial classes to test the class time, meet your Deaf instructor, and make sure the teaching style fits your goals.",
        ],
      },
      {
        heading: "4. What to Check Before Enrolling in Any Sign Language School",
        paragraphs: [
          "Not all KSL programs deliver equal results. Before paying fees anywhere in Kenya, ask four direct questions:",
        ],
        bullets: [
          "Are classes taught by native Deaf instructors or only hearing teachers?",
          "Is there an active Deaf community where students can practice after class?",
          "Are online classes live and two-way on video, or just pre-recorded slides?",
          "Can you sit in on free trial classes before paying tuition?",
        ],
      },
    ],
    keyTakeaways: [
      "Ephphatha KSL fees are KES 10,000 (Level 1), KES 9,500 (Level 2), KES 9,500 (Level 3), and KES 6,500 (Attachment).",
      "Online evening classes (8:00–9:00 PM EAT) and Sunday Nairobi classes (2:00–4:00 PM) share the exact same tuition.",
      "Three annual intakes run in January, May, and September — and every new student starts with 3 FREE trial classes.",
    ],
  },
  {
    slug: "become-ksl-interpreter-kenya",
    title:
      "How to Become a Kenyan Sign Language (KSL) Interpreter in Kenya",
    metaTitle:
      "How to Become a Kenyan Sign Language (KSL) Interpreter in Kenya",
    description:
      "Step-by-step roadmap to becoming a skilled Kenyan Sign Language (KSL) interpreter in Kenya — training levels, Deaf community immersion, practice hours, and career opportunities.",
    category: "Careers & Interpreting",
    readTime: "6 min read",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    heroImage: "/ephphatha-community.JPG",
    heroAlt:
      "Woodley Deaf Community and Ephphatha KSL learners practicing live interpretation",
    intro:
      "Demand for skilled Kenyan Sign Language (KSL) interpreters is growing across Kenyan churches, courts, universities, hospitals, NGOs, corporate events, and broadcast media. Becoming a trusted interpreter takes more than memorizing vocabulary — it requires deep linguistic fluency, ethical discipline, and genuine acceptance within the Deaf community.",
    sections: [
      {
        heading: "1. Build Solid Foundation Through Levels 1, 2 & 3",
        paragraphs: [
          "Every strong KSL interpreter starts as a humble language learner. Rushing into live interpreting after only a few weeks of basic signs causes misunderstandings and frustrates Deaf audiences. Complete structured training across Level 1 (Foundation), Level 2 (Conversational), and Level 3 (Advanced) so you master classifiers, spatial grammar, and facial non-manual markers.",
        ],
      },
      {
        heading: "2. Prioritize Receptive Skills & Deaf Community Immersion",
        paragraphs: [
          "Many hearing learners can sign reasonably clearly, yet freeze when a Deaf person signs back at natural conversational speed. That gap — receptive fluency — only closes through consistent, real-world immersion.",
          "Completing a supervised Community Attachment (like Ephphatha's Woodley Deaf Community attachment) immerses you in natural Deaf conversations, regional sign variations, and cultural nuances that no textbook can replicate.",
        ],
      },
      {
        heading: "3. Learn Interpreting Ethics & Domain Vocabulary",
        paragraphs: [
          "Professional interpreting involves confidentiality, impartiality, accuracy, and knowing when to work with a co-interpreter on long assignments. Depending on where you plan to serve, you will also expand your specialized vocabulary:",
        ],
        bullets: [
          "Education & Universities — lecturing, academic terminology, and exam accessibility.",
          "Healthcare & Counselling — patient confidentiality, symptoms, prescriptions, and consent.",
          "Church & Community Events — songs, scripture, cultural idioms, and platform visibility.",
          "Corporate, NGO & Public Sector — conferences, civic meetings, legal settings, and media broadcasts.",
        ],
      },
      {
        heading: "4. Start Your First Step Today (Risk-Free)",
        paragraphs: [
          "Several Ephphatha graduates — including practicing KSL interpreters and community advocates — began as complete beginners nervous about making mistakes. With live native Deaf instructors, evening online classes (8:00–9:00 PM EAT), and Sunday sessions in Adams Arcade, Nairobi, you can build real fluency alongside work or university studies.",
        ],
      },
    ],
    keyTakeaways: [
      "Complete Levels 1, 2, and 3 before taking on live interpreting assignments.",
      "Receptive fluency (understanding native Deaf signers) comes from community immersion and attachment.",
      "Strong KSL interpreters are in growing demand across education, healthcare, churches, NGOs, and corporate events in Kenya.",
    ],
  },
];

export function getGuideBySlug(slug: string): KslGuide | undefined {
  return KSL_GUIDES.find((g) => g.slug === slug);
}
