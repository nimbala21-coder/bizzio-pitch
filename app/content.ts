// PITCH_DATA contains all the content for the pitch deck presentation.
export const PITCH_DATA = {
  companyName: "bizzio",
  tagline: "Bizzio is the 2-minute social media marketer for micro businesses.",
  subheadline: "Built for owners with no time, no team, no training.",
  // sector and mission are used in IntroSlide
  sector: "SaaS / MarTech",
  mission: "Empowering 2.6M solopreneurs to dominate social media in minutes, not hours.",
  brand: {
    purple: "#6B2FBF",
    orange: "#FFB100"
  },
  // problem data used in ProblemSlide
  problem: {
    title: "The Solopreneur Stagnation",
    points: [
      { id: '1', type: 'clock', title: "Time Poverty", desc: "Jessica spends 10+ hours a week on manual marketing tasks." },
      { id: '2', type: 'layout', title: "Design Friction", desc: "Canva requires skills she doesn't have and time she can't spare." },
      { id: '3', type: 'alert', title: "Revenue Leak", desc: "Every empty chair is $180 revenue risk. Manual tools don't fill chairs fast enough." }
    ],
    footerNote: "The tools weren't built for people who stand on their feet all day."
  },
  // solution data used in SolutionSlide
  solution: {
    productName: "Bizzio",
    description: "The world's first interface designed specifically for 'The Chair Economy'.",
    features: [
      { text: "Voice-to-Campaign Orchestration" },
      { text: "Auto-Brand Identity Guardrails" },
      { text: "One-Tap Multi-Channel Sync" }
    ],
    stats: [
      { label: "Efficiency", value: "30x Faster" },
      { label: "Adoption", value: "Zero Training" }
    ]
  },
  // traction data used in TractionSlide
  traction: {
    headline: "Proven Demand. Measured Results.",
    metrics: [
      { val: "87.5%", label: "Conversion", detail: "Of beta testers signed up to pay" },
      { val: "$29", label: "ARPU", detail: "Targeted starter subscription" },
      { val: "60s", label: "Speed", detail: "From voice prompt to published post" }
    ]
  },
  // ask data used in AskSlide
  ask: {
    amount: "$750,000",
    round: "Pre-Seed",
    purpose: "To scale our engineering team and capture the Canadian beauty market beachhead.",
    email: "invest@bizzio.ai"
  },
  // insight data used in InsightSlide
  insight: {
    points: [
      "Micro-businesses are 90% of the economy.",
      "Current tools assume a desk-job workflow.",
      "The 'Interface Gap' is the real barrier to entry."
    ],
    conclusion: "The winner won't be the best AI model, but the best workflow for people who work with their hands."
  },
  // competition data used in CompetitionSlide
  competition: {
    headline: "We are building a new category: Workflow-First Marketing.",
    table: [
      { metric: "Time to Post", agency: "Days", diy: "30-60 Min", bizzio: "60 Seconds" },
      { metric: "Monthly Cost", agency: "$500+", diy: "$15+", bizzio: "$29" },
      { metric: "Design Skill", agency: "Not Needed", diy: "Mandatory", bizzio: "Automated" }
    ]
  },
  jessica: {
    headline: "Social media is mandatory. But the tools weren't built for people like Jessica.",
    name: "Jessica",
    role: "Professional Stylist, Toronto",
    photoUrl: "/jessica.jpg",
    rent: "$1,600/mo",
    location: "Downtown Toronto",
    priorities: [
      "Filling 3 empty slots this week ($180 revenue risk)",
      "Reaching new customers for the New Year push",
      "Staying visible while working behind the chair",
      "Finding 10 minutes to post something"
    ],
    masters: [
      "Precision Fade & Color Mastery",
      "5-Star Customer Service",
      "Great Rapport with Customers",
      "Known to be Reliable",
      "Remembers Birthdays Without a CRM"
    ],
    struggles: [
      "Managing Instagram",
      "Creating TikTok Videos",
      "Creating Canva Templates",
      "Fixing Toronto Traffic"
    ],
    stats: [
      { label: "$1,200/mo suite rent", value: "Fixed Overhead" },
      { label: "3 empty slots = $180 lost", value: "Weekly Revenue Risk" },
      { label: "Zero Marketing Support", value: "The Solopreneur Reality" }
    ]
  },
  mismatch: {
    headline: "Marketing tools were built for people at desks. Jessica works on her feet.",
    desk: {
      title: "Built for The Desk Economy",
      points: ["8-hour blocks of focus", "Stable internet & large screens", "Design skills assumed"],
      italic: "Designed for people who sit. Useless for people who stand."
    },
    chair: {
      title: "THE BIZZIO ERA - The Chair Economy",
      subtitle: "Built for the Salon Reality:",
      points: ["60-second execution", "Mobile-native orchestration", "Zero \"Blank Canvas\" anxiety"],
      orangeText: "Built for the person holding the scissors."
    }
  },
  market: {
    headline: "We start with 28K Canadian salons, then expand to a $52B opportunity.",
    totalTam: "$52B",
    pins: [
      { label: "Canadian Beauty Salons", detail: "28K establishments • $730M TAM", status: "knotted" },
      { label: "US Beauty Salons", detail: "347K units • $7B TAM", status: "pending" },
      { label: "Gyms & Spas", detail: "Adjacent vertical", status: "pending" },
      { label: "NA Micro-SMB", detail: "$52B North American TAM", status: "pending" }
    ],
    pricing: [
      { price: "$29/mo", name: "Starter", detail: "1-2 users" },
      { price: "$49/mo", name: "Pro", detail: "3-8 users" }
    ],
    rationale: [
      { icon: "🔗", title: "Network Effects", desc: "10/10 referral culture" },
      { icon: "📍", title: "Channel Access", desc: "Distributors + conventions" }
    ]
  },
  demo: {
    headline: "Bizzio turns a spoken idea into a published campaign in 60 seconds.",
    videoUrl: "https://www.youtube.com/embed/Tlq_uqGGwgA",
    steps: [
      { title: "1. Speak Intent", sub: "Say it like you're talking to a customer." },
      { title: "2. Generate Vibe", sub: "AI builds the assets, captions, and tags." },
      { title: "3. Publish All", sub: "One tap to Instagram, FB, TikTok, & WA." }
    ],
    footer: "Vibe marketing for micro businesses. No design. No typing."
  },
  validation: {
    headline: "We picked the market most primed to adopt—and most likely to spread the word.",
    subheadline: "Beauty salons: highest urgency, strongest referral networks, 87% micro-businesses.",
    metrics: [
      { val: "87.5%", label: "Sign-up", detail: "Convention pilot" },
      { val: "100%", label: "Switch", detail: "Would leave Canva" },
      { val: "<2min", label: "Approval", detail: "Instant gratification" }
    ],
    unlock: "Create once. Publish everywhere.",
    comparison: [
      { label: "Agencies", val: "$400+/mo" },
      { label: "Canva", val: "30min per platform" },
      { label: "Bizzio", val: "Under 2 minutes", highlight: "all platforms" }
    ]
  },
  team: {
    headline: "MIT trained. Globally tested. Ready to execute.",
    members: [
      { name: "Nim Bala", country: "Canada", flag: "🇨🇦", expertise: "Product, Social Media Marketer, Solopreneur", photo: "/team/nim.jpeg" },
      { name: "Jogin Alex", country: "UAE", flag: "🇦🇪", expertise: "Design & Architecture", photo: "/team/jogin.jpeg" },
      { name: "Unika Cleary", country: "USA", flag: "🇺🇸", expertise: "Marketing, Beauty Industry, Solopreneur", photo: "/team/unika.jpeg" },
      { name: "Diego Uribe-Etxeverría", country: "Chile", flag: "🇨🇱", expertise: "Ops Guru, C-Level Experience", photo: "/team/diego.jpeg" },
      { name: "Jack Jacinto", country: "USA", flag: "🇺🇸", expertise: "SaaS Leader", photo: "/team/jack.jpeg" }
    ]
  },
  vision: {
    headline: "You know a Jessica. They deserve to be seen.",
    subheadline: "The stylist you trust. The trainer who changed your life. The cafe owner who knows your order.",
    mission: "Micro-businesses are the backbone of our economy. We make them visible.",
    ask: {
      title: "JOIN THE MISSION",
      amount: "$250K",
      purpose: "to launch beta and reach 1,000 businesses.",
      note: "Angel investors welcome."
    },
    contact: {
      email: "bizzio.ai@gmail.com",
      website: "www.bizzio.ai"
    }
  }
};
