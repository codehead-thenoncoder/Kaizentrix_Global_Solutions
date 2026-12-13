// Authoritative Business Portal Homepage Data
// Grounded strictly in "kgs bussiness details deck.pdf" & existing verified KGS routes.

export interface CompetencyNodeData {
  id: string;
  label: string;
  shortLabel: string;
  ring: "core" | "outer";
  iconKey:
    | "code"
    | "database"
    | "brain"
    | "cloud"
    | "briefcase"
    | "users"
    | "graduation"
    | "server"
    | "shield";
  angleDeg: number;
  summary: string;
}

export interface CapabilityPillar {
  id: string;
  num: string;
  title: string;
  challengeSolved: string;
  description: string;
  outcomes: string[];
  iconKey: "code" | "briefcase" | "database" | "shield" | "brain" | "cloud";
  deviceUi: {
    url: string;
    appName: string;
    headline: string;
    accent: string;
    modules: { title: string; state: string; detail: string }[];
  };
}

export interface EcosystemDeckCard {
  id: string;
  tint: string;
  badge: string;
  metric: string;
  name: string;
  role: string;
  quote: string;
  href: string;
  ctaLabel: string;
}

export interface ProductShowcaseItem {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  highlights: string[];
  href: string;
  ctaLabel: string;
  inquiryTopic: string;
  accent: string;
  surfaceTint: string;
  visualKind: "warehub" | "kaizencare" | "kaizendefense" | "aigateway";
}

export interface GroupEntityItem {
  id: string;
  name: string;
  regionTag: string;
  roleTitle: string;
  description: string;
  highlight?: string;
}

export const KGS_SVAYAM_DATA = {
  brand: {
    name: "Kaizentrix Global Solutions",
    shortName: "KGS",
    tagline: "Continuous Innovation. Global Impact.",
    domain: "www.kaizentrixglobal.com",
    email: "enquiry@kaizentrixglobal.com",
    phone: "+91 91879 80031",
    landline: "080-23143355",
    address:
      "100, DC Complex, 80 Feet Rd, Nagarbhavi 1st Stage, Chandra Layout, Vijayanagar, Bengaluru, 560040",
    hours: "Mon – Fri · 09:00 AM to 06:00 PM IST",
    whatsapp: {
      url: "https://wa.me/919187980031",
      display: "+91 91879 80031",
    },
    linkedin: {
      url: "https://linkedin.com/company/kaizentrix-global-solutions",
      handle: "kaizentrix-global-solutions",
    },
    instagram: "https://instagram.com/KAIZENTRIX_GLOBAL_SOLUTIONS",
  },

  hero: {
    eyebrow: "PRODUCTS · PEOPLE · TECHNOLOGY",
    titleTop: "Continuous Innovation.",
    titleHighlight: "Global Impact.",
    description:
      "We help businesses develop software products, manage multi-cloud infrastructure, strengthen cybersecurity, and build AI solutions (Agentic AI & AIOps) — alongside practical technology internships.",
    primaryCta: {
      label: "Explore Our Capabilities",
      href: "#how",
    },
    secondaryCta: {
      label: "Discuss Your Requirements",
    },
    metrics: [
      { value: "80+", label: "Projects Delivered" },
      { value: "98%", label: "Security Score" },
      { value: "99.9%", label: "Uptime SLA" },
      { value: "50+", label: "Clients Served" },
    ],
    ecosystemNodes: [
      // INNER RING — CORE COMPETENCIES
      {
        id: "software-product",
        label: "Software / Product Development",
        shortLabel: "Software / Product\nDevelopment",
        ring: "core",
        iconKey: "code",
        angleDeg: 90,
        summary:
          "Full-lifecycle application engineering, SaaS platforms, APIs, QA, and modernization.",
      },
      {
        id: "data-engineering",
        label: "Data Engineering",
        shortLabel: "Data\nEngineering",
        ring: "core",
        iconKey: "database",
        angleDeg: 215,
        summary:
          "Structured data pipelines, warehousing, BI reporting, and operational analytics.",
      },
      {
        id: "ai-ml",
        label: "Artificial Intelligence (AI) & Machine Learning (ML)",
        shortLabel: "Artificial Intelligence (AI)\n& Machine Learning (ML)",
        ring: "core",
        iconKey: "brain",
        angleDeg: 325,
        summary:
          "Practical AI integration, conversational systems, automation, and ML model workflows.",
      },
      // OUTER RING — OTHER COMPETENCIES
      {
        id: "cloud-devops",
        label: "Cloud Competencies & DevOps",
        shortLabel: "Cloud Competencies\n& DevOps",
        ring: "outer",
        iconKey: "cloud",
        angleDeg: 122,
        summary:
          "Cloud migration, CI/CD automation, resilient multi-cloud architecture, and cost control.",
      },
      {
        id: "it-consulting",
        label: "IT Consulting Services",
        shortLabel: "IT Consulting\nServices",
        ring: "outer",
        iconKey: "briefcase",
        angleDeg: 58,
        summary:
          "Architecture assessments, modernization roadmaps, and pragmatic enterprise IT advisory.",
      },
      {
        id: "talent-acquisition",
        label: "Talent Acquisition & Placement Services",
        shortLabel: "Talent Acquisition\n& Placement Services",
        ring: "outer",
        iconKey: "users",
        angleDeg: 356,
        summary:
          "Hire-Train-Deploy delivery teams and vetted engineers aligned to live technology stacks.",
      },
      {
        id: "corporate-learning",
        label: "Corporate Learning & Development Program",
        shortLabel: "Corporate Learning &\nDevelopment Program",
        ring: "outer",
        iconKey: "graduation",
        angleDeg: 304,
        summary:
          "Structured enterprise capability programs and applied technical upskilling tracks.",
      },
      {
        id: "it-infrastructure",
        label: "IT Infrastructure Management",
        shortLabel: "IT Infrastructure\nManagement",
        ring: "outer",
        iconKey: "server",
        angleDeg: 232,
        summary:
          "24/7 operational monitoring, hybrid environment reliability, and systems administration.",
      },
      {
        id: "cybersecurity",
        label: "Cybersecurity",
        shortLabel: "Cybersecurity",
        ring: "outer",
        iconKey: "shield",
        angleDeg: 184,
        summary:
          "Vulnerability testing, cloud security posture management, and continuous threat vigilance.",
      },
    ] as CompetencyNodeData[],
  },

  stepNames: ["Core: Software", "Core: Data & AI", "Cybersecurity", "Cloud & Infra", "Talent & L&D"],

  steps: [
    {
      id: "s1",
      step: 1,
      eyebrow: "Core Competency · 01 · Software / Product Development",
      title: "Software shaped around your operations.",
      body: "Across **discovery, UX design, architecture, engineering and QA**, we build SaaS platforms, enterprise APIs, and proprietary products such as **Ware Hub 360** and **Kaizen Care**.",
    },
    {
      id: "s1b",
      step: 1,
      eyebrow: "Core Competency · Collaborative Product Delivery",
      title: "Clear visibility from sprint to release.",
      body: "Transparent milestone reviews align product architects, full-stack engineers, and business stakeholders around how software supports day-to-day execution.",
    },
    {
      id: "s2",
      step: 2,
      eyebrow: "Core Competency · 02 & 03 · Data Engineering & AI / ML",
      title: "Trusted pipelines powering practical AI.",
      body: "Design structured **data warehouses, BI analytics, and production AI & ML workflows** — routed with centralized governance and guardrails through **AI Gateway**.",
    },
    {
      id: "s3",
      step: 3,
      eyebrow: "Other Competency · Cybersecurity & Compliance",
      title: "See risks earlier. Strengthen controls.",
      body: "Protect cloud and application workloads with **threat modelling, penetration testing, zero-trust architecture, and Kaizen Defense** continuous posture monitoring.",
    },
    {
      id: "s4",
      step: 4,
      eyebrow: "Other Competency · Cloud, DevOps & IT Infrastructure",
      title: "Resilient multi-cloud and 24/7 IT operations.",
      body: "Pair **Cloud Competencies & DevOps** across **AWS, Azure, and Google Cloud** with **IT Consulting Services** and continuous **IT Infrastructure Management**.",
    },
    {
      id: "s5",
      step: 5,
      eyebrow: "Other Competency · Talent Acquisition & Corporate L&D",
      title: "Industry-ready teams and capability building.",
      body: "Scale engineering capacity through **Talent Acquisition & Placement Services** alongside our **Corporate Learning & Development** and **CWDP / CSAP** readiness programs.",
    },
  ],

  system: {
    title: ["Core & Other.", "One 360° ecosystem."],
    body: "Core software, data engineering, and AI/ML depth connected seamlessly with cloud & DevOps, cybersecurity, IT consulting & infrastructure, and talent readiness.",
    labels: ["Software & Products", "Data & AI / ML", "Cybersecurity", "Cloud & IT Infra", "Talent & L&D"],
  },

  result: {
    title: ["Core engineering depth.", "Supporting capabilities.", "Measurable clarity."],
    cta: "Book a Consultation",
    note: "Kaizentrix Global Solutions Private Limited · Bengaluru, India.",
  },

  demo: {
    business: "Kaizentrix Global",
    mono: "K",
    domain: "kaizentrixglobal.com",
    handle: "kaizentrix_global",
    offer: "Core · Ware Hub 360 v3.4 & Kaizen Care v2.1 Live",
    seoQuery: "snowflake + bigquery -> ai-gateway --guardrails",
    adQueries: [
      "aws + azure + gcp · multi-cloud iac deploy",
      "ci/cd pipeline · zero-downtime · 99.9% sla",
      "24/7 noc monitor · patch & incident triage",
    ],
  },

  whyWeExist: {
    eyebrow: "WHY WE EXIST · CORE CAPABILITIES",
    title: "Built to Bridge Enterprise Ambition and Execution.",
    intro:
      "Growing organizations rarely struggle for ideas — they struggle when software delivery, infrastructure management, security controls, AI integration, and engineering talent operate in disconnected silos.",
    challenges: [
      {
        label: "Disconnected Delivery",
        detail:
          "Application teams, cloud infrastructure, and cybersecurity controls often move at different speeds — creating brittle handoffs and operational risk.",
      },
      {
        label: "Operational & Security Pressure",
        detail:
          "Multi-cloud estates, evolving compliance expectations, and continuous uptime demands strain internal teams when reactive maintenance replaces engineering.",
      },
      {
        label: "Practical AI & Talent Gaps",
        detail:
          "Adopting AI models cleanly and retaining industry-ready developers requires cohesive tooling and structured capability pipelines — not one-off experiments.",
      },
    ],
    capabilitiesHeading: "How KGS Solves It — Six Connected Capabilities",
    capabilities: [
      {
        id: "cap-software",
        num: "01",
        title: "Software Development",
        challengeSolved: "Bridges product ideas to maintainable production software",
        description:
          "Custom enterprise applications, SaaS platforms, APIs, UI/UX engineering, QA testing, and continuous software evolution tailored to real operational workflows.",
        outcomes: ["Web & Mobile Systems", "SaaS & API Architecture", "Lifecycle Modernization"],
        iconKey: "code",
        deviceUi: {
          url: "build.kaizentrix.internal/engineering",
          appName: "KGS Engineering Suite",
          headline: "Full-Stack Product & API Delivery",
          accent: "#1266BE",
          modules: [
            { title: "Application Core", state: "Type-Safe APIs", detail: "Web, mobile & internal portals" },
            { title: "Automated QA", state: "Verified", detail: "End-to-end release gates" },
            { title: "Modular SaaS", state: "Production", detail: "Multi-tenant architecture & isolation" },
          ],
        },
      },
      {
        id: "cap-consulting",
        num: "02",
        title: "IT Consulting & Services",
        challengeSolved: "Aligns technical roadmaps with measurable business priorities",
        description:
          "Structured architecture reviews, stack modernization planning, vendor governance, and advisory leadership to remove delivery bottlenecks cleanly.",
        outcomes: ["Architecture Reviews", "Transformation Roadmaps", "Managed Delivery"],
        iconKey: "briefcase",
        deviceUi: {
          url: "advisory.kaizentrix.internal/roadmaps",
          appName: "KGS Architecture Desk",
          headline: "IT Consulting & Delivery Governance",
          accent: "#3D6C8B",
          modules: [
            { title: "System Audit", state: "Mapped", detail: "Legacy bottleneck identification" },
            { title: "Delivery Roadmap", state: "Phased", detail: "Milestone-driven rollout plan" },
            { title: "Managed Support", state: "Structured", detail: "Continuity & release ownership" },
          ],
        },
      },
      {
        id: "cap-data",
        num: "03",
        title: "Data & Analytics",
        challengeSolved: "Turns scattered operational records into trusted visibility",
        description:
          "Modern data engineering pipelines, warehouse foundations, business intelligence reporting, and analytical models built for timely operational decisions.",
        outcomes: ["Data Pipelines & ETL", "Cloud Data Warehouses", "Operational BI"],
        iconKey: "database",
        deviceUi: {
          url: "data.kaizentrix.internal/pipelines",
          appName: "KGS Data Platform",
          headline: "Connected Pipelines & Operational BI",
          accent: "#0891B2",
          modules: [
            { title: "Ingestion Sync", state: "Structured", detail: "Transactional & event streams" },
            { title: "Warehouse Layer", state: "Unified", detail: "Curated analytical schemas" },
            { title: "Executive Views", state: "Live", detail: "Audit-ready operational reporting" },
          ],
        },
      },
      {
        id: "cap-security",
        num: "04",
        title: "Cybersecurity",
        challengeSolved: "Embeds proactive posture across applications and cloud infrastructure",
        description:
          "Vulnerability assessments, security architecture, threat monitoring, and compliance alignment built into development and runtime operations.",
        outcomes: ["Cloud Posture Checks", "Vulnerability Assessment", "Security Governance"],
        iconKey: "shield",
        deviceUi: {
          url: "defense.kaizentrix.security/posture",
          appName: "Kaizen Defense Console",
          headline: "Continuous Cloud Security & Triage",
          accent: "#1E2A58",
          modules: [
            { title: "Posture Checks", state: "Enforced", detail: "Zero-trust identity & network rules" },
            { title: "Threat Signals", state: "Monitored", detail: "Prioritized vulnerability remediation" },
            { title: "Audit Controls", state: "Aligned", detail: "Traceable governance baselines" },
          ],
        },
      },
      {
        id: "cap-ai",
        num: "05",
        title: "Artificial Intelligence & Machine Learning",
        challengeSolved: "Moves AI from isolated prototypes to governed production workflows",
        description:
          "Centralized model orchestration, conversational automation, intelligent document workflows, and domain-tuned ML integration across enterprise tools.",
        outcomes: ["Model Integration", "Workflow Automation", "Conversational Systems"],
        iconKey: "brain",
        deviceUi: {
          url: "gateway.kaizentrix.ai/models",
          appName: "KGS AI Gateway",
          headline: "Governed AI Model Integration",
          accent: "#0E7490",
          modules: [
            { title: "Model Routing", state: "Centralized", detail: "Unified multi-provider API gateway" },
            { title: "Workflow Agents", state: "Assistive", detail: "Human-reviewed process automation" },
            { title: "Prompt Guardrails", state: "Protected", detail: "Enterprise data boundary enforcement" },
          ],
        },
      },
      {
        id: "cap-cloud",
        num: "06",
        title: "Cloud & Infrastructure Solution",
        challengeSolved: "Delivers resilient foundations built to operate and scale cleanly",
        description:
          "Cloud architecture, workload migration, DevOps automation, hybrid infrastructure management, and continuous reliability across AWS, Azure, and GCP.",
        outcomes: ["Multi-Cloud Architecture", "DevOps Automation", "Infrastructure Operations"],
        iconKey: "cloud",
        deviceUi: {
          url: "cloud.kaizentrix.internal/infra",
          appName: "KGS Cloud & DevOps",
          headline: "Multi-Cloud & Hybrid Foundations",
          accent: "#4E8A18",
          modules: [
            { title: "Cloud Foundation", state: "Multi-Cloud", detail: "AWS, Azure & Google Cloud setup" },
            { title: "CI/CD Automation", state: "Repeatable", detail: "Infrastructure as code deployment" },
            { title: "NOC Operations", state: "Active", detail: "Continuous resilience & monitoring" },
          ],
        },
      },
    ] as CapabilityPillar[],
  },

  productsSection: {
    eyebrow: "OUR PRODUCTS",
    title: "Four Focused Platforms. Built From Live Delivery Experience.",
    intro:
      "Alongside custom client engineering, KGS develops practical software platforms addressing warehouse automation, healthcare coordination, cloud security, and centralized AI orchestration.",
    products: [
      {
        id: "ware-hub-360",
        name: "Ware Hub 360",
        category: "Operations & Logistics",
        subtitle: "Inventory and Warehouse Automation",
        description:
          "Streamlines receiving, bin allocation, stock movement tracking, and order dispatch workflows for connected warehouse visibility.",
        highlights: ["Receiving & Putaway", "Real-Time Stock Visibility", "Order & Dispatch Control"],
        href: "/business/products",
        ctaLabel: "View Product Capabilities",
        inquiryTopic: "Ware Hub 360 walkthrough",
        accent: "#1266BE",
        surfaceTint: "#E9F0F7",
        visualKind: "warehub",
      },
      {
        id: "kaizen-care",
        name: "Kaizen Care",
        category: "Healthcare Technology",
        subtitle: "Teleconsultation and Doctor & Patient Management",
        description:
          "Coordinates remote consultations, appointment scheduling, doctor workflows, and organized patient engagement in one accessible platform.",
        highlights: ["Remote Teleconsultation", "Doctor Schedules", "Patient Workflow Management"],
        href: "/business/products",
        ctaLabel: "View Product Capabilities",
        inquiryTopic: "Kaizen Care demo",
        accent: "#4E8A18",
        surfaceTint: "#ECF6E6",
        visualKind: "kaizencare",
      },
      {
        id: "kaizen-defense",
        name: "Kaizen Defense",
        category: "Cloud Security",
        subtitle: "Cloud Protection and Cybersecurity",
        description:
          "Unifies cloud posture monitoring, threat visibility, and remediation tracking so engineering and security teams respond with clarity.",
        highlights: ["Cloud Posture Checks", "Threat Triage Signals", "Compliance Readiness"],
        href: "/business/products",
        ctaLabel: "View Product Capabilities",
        inquiryTopic: "Kaizen Defense assessment",
        accent: "#1E2A58",
        surfaceTint: "#E6ECF5",
        visualKind: "kaizendefense",
      },
      {
        id: "ai-gateway",
        name: "AI Gateway",
        category: "Enterprise AI Infrastructure",
        subtitle: "Centralized AI Model Integration",
        description:
          "Provides a single governed control layer to connect, route, monitor, and integrate multiple AI models into internal and customer-facing applications.",
        highlights: ["Unified Model Routing", "Central API Governance", "Enterprise App Integration"],
        href: "/business/products",
        ctaLabel: "View Product Capabilities",
        inquiryTopic: "AI Gateway architecture briefing",
        accent: "#0891B2",
        surfaceTint: "#E6F6FA",
        visualKind: "aigateway",
      },
    ] as ProductShowcaseItem[],
  },

  aboutSection: {
    eyebrow: "WHO WE ARE · ABOUT US",
    title: "Product Engineering Depth Backed by a Global Technology Ecosystem.",
    summary:
      "Kaizentrix Global Solutions (KGS) is an India-based software and product engineering company headquartered in Bengaluru, backed by 11+ years of technology expertise and global industry experience across live customer engagements, product platforms, and enterprise delivery initiatives.",
    highlights: [
      {
        value: "11+ Years",
        label: "Technology expertise & global industry experience",
      },
      {
        value: "4 Products",
        label: "Ware Hub 360, Kaizen Care, Kaizen Defense & AI Gateway",
      },
      {
        value: "6 Capabilities",
        label: "Software, Consulting, Data, Security, AI/ML & Cloud",
      },
      {
        value: "Bengaluru HQ",
        label: "Collaborating with teams across global markets",
      },
    ],
    groupHeading: "The Diversified Group & Partner Ecosystem",
    groupIntro:
      "KGS operates as the product engineering and capability hub alongside specialized group companies and partners spanning India and South Africa.",
    groupEntities: [
      {
        id: "kgs",
        name: "Kaizentrix Global Solutions (KGS)",
        regionTag: "India · Product Company",
        roleTitle: "Innovative Products, Platforms & Capability Hub",
        description:
          "Builds proprietary software products (Ware Hub 360, Kaizen Care, Kaizen Defense, AI Gateway), custom digital engineering, and industry-ready talent programs (CWDP & CSAP).",
        highlight: "Core Hub",
      },
      {
        id: "infystrat",
        name: "InfyStrat",
        regionTag: "South Africa · IT Services & Solutions",
        roleTitle: "Digital & Technology Delivery Across International Markets",
        description:
          "Delivers IT services, digital transformation, enterprise consulting, and technology solutions serving organizations across South Africa and global partner corridors.",
      },
      {
        id: "stratnex",
        name: "StratNex",
        regionTag: "India · IT Services & Solutions",
        roleTitle: "Enterprise IT, Managed Services & Cloud Support",
        description:
          "Focuses on India-based IT services and managed technology operations spanning cloud infrastructure, cybersecurity support, and application delivery.",
      },
      {
        id: "gtv-power",
        name: "GTV Power Pvt. Ltd. (GTVP)",
        regionTag: "Pan-India · Power & Data Centres",
        roleTitle: "Power Infrastructure & Data Centre Solutions",
        description:
          "Delivers electrical power infrastructure, critical resilience, and data centre facilities across India with 11+ years of operational execution.",
      },
    ] as GroupEntityItem[],
    globalPresenceRegions: [
      "India (Bengaluru HQ)",
      "USA & Canada",
      "UK & European Union",
      "UAE, Saudi Arabia & Qatar",
      "South Africa, Kenya, Nigeria & Egypt",
      "Japan, Singapore, Philippines & Australia",
    ],
    storyCards: [
      {
        id: "card-kgs",
        tint: "#1266BE",
        badge: "Core Product Company · India HQ",
        metric: "11+ Years Expertise",
        name: "Kaizentrix Global Solutions (KGS)",
        role: "Software, Products & Competency Hub · Bengaluru",
        quote:
          "India-based software and product engineering company building Ware Hub 360, Kaizen Care, Kaizen Defense, and AI Gateway alongside enterprise cloud, cybersecurity, and AI delivery.",
        href: "/business/about",
        ctaLabel: "Read About Kaizentrix",
      },
      {
        id: "card-infystrat",
        tint: "#1E2A58",
        badge: "International Partner · South Africa",
        metric: "IT Services & Solutions",
        name: "InfyStrat",
        role: "South Africa IT Services & Enterprise Delivery",
        quote:
          "South Africa-based IT services and technology solutions organization collaborating within the broader ecosystem across digital transformation and enterprise consulting.",
        href: "/business/about",
        ctaLabel: "View Group Ecosystem",
      },
      {
        id: "card-stratnex",
        tint: "#0F4C81",
        badge: "Group Company · India",
        metric: "Managed IT & Cloud",
        name: "StratNex",
        role: "India IT Services, Infrastructure & Security Support",
        quote:
          "India-based IT services and solutions company focused on managed technology operations, cloud support, cybersecurity readiness, and application lifecycle continuity.",
        href: "/business/services",
        ctaLabel: "Explore Service Scope",
      },
      {
        id: "card-gtvp",
        tint: "#36690B",
        badge: "Infrastructure Partner · Pan-India",
        metric: "11+ Years Execution",
        name: "GTV Power Pvt. Ltd. (GTVP)",
        role: "Power Infrastructure & Data Centre Solutions",
        quote:
          "Specialist partner delivering electrical power infrastructure, critical resilience, and data centre facilities across India with over 11 years of operational experience.",
        href: "/business/industries",
        ctaLabel: "Explore Industry Solutions",
      },
      {
        id: "card-talent",
        tint: "#0E7490",
        badge: "Talent Readiness · Hire-Train-Deploy",
        metric: "CWDP (6M) & CSAP (1M)",
        name: "Corporate Learning & Talent Pipeline",
        role: "Live Project Training & Team Deployment",
        quote:
          "Structured six-month CWDP and one-month CSAP readiness tracks aligning engineers directly with enterprise software, cloud, data, and AI stacks before deployment.",
        href: "/business/talent",
        ctaLabel: "Explore Talent Programs",
      },
      {
        id: "card-global",
        tint: "#1B3B6F",
        badge: "Global Footprint · Multi-Region",
        metric: "5 Continents Connected",
        name: "Global Delivery & Partnerships",
        role: "India HQ Collaborating Across Global Markets",
        quote:
          "Engineering and advisory collaboration supporting partners across India, USA, Canada, UK & Europe, UAE/Saudi/Qatar, Africa, and Asia-Pacific.",
        href: "/business/contact",
        ctaLabel: "Connect With Bengaluru HQ",
      },
    ] as EcosystemDeckCard[],
  },

  finalCta: {
    eyebrow: "PARTNER WITH KAIZENTRIX",
    title: ["Let's Build", "What's Next."],
    sub: "Discuss your software engineering, proprietary product adoption, cloud & cybersecurity modernization, or technical talent requirements directly with our Bengaluru team.",
    primaryCta: {
      label: "Discuss Your Requirements",
    },
    secondaryCta: {
      label: "Explore Service Engagement",
      href: "/business/contact",
    },
    quickContactNote:
      "Bengaluru Headquarters · enquiry@kaizentrixglobal.com · +91 91879 80031",
  },
} as const;
