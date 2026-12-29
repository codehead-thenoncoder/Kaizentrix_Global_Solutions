/**
 * @file Business Portal Homepage Data Catalog
 * @module src/components/business/svayamBusinessData
 * @description Structured copy, 7 competencies, proprietary products, and contact data for /business.
 */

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
    hours: "Mon - Fri · 09:00 AM to 06:00 PM IST",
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
      "We help businesses develop software products, manage multi-cloud infrastructure, strengthen cybersecurity, and build AI solutions (Agentic AI & AIOps).",
    primaryCta: {
      label: "Explore Our Competencies",
      href: "#how",
    },
    secondaryCta: {
      label: "Discuss Your Requirements",
    },
    metrics: [
      { value: "11+ Years", label: "Technology Expertise" },
      { value: "896+", label: "Clients Served" },
      { value: "17 Markets", label: "Global Presence" },
    ],
  },

  stepNames: [
    "01 · Software",
    "02 · Data Eng",
    "03 · AI & ML",
    "04 · Cloud",
    "05 · IT Infra",
    "06 · Security",
    "07 · Consulting",
  ],

  steps: [
    {
      id: "s1",
      step: 1,
      title: "Custom software built for you.",
      body: "We design and build reliable apps, APIs, and platforms like **Ware Hub 360** and **Kaizen Care**.",
    },
    {
      id: "s2",
      step: 2,
      title: "Clean data you can trust.",
      body: "We organize your company data into clear pipelines, warehouses, and **live business dashboards**.",
    },
    {
      id: "s3",
      step: 3,
      title: "Practical AI for daily work.",
      body: "We build helpful automation and **AI workflows** with safe controls through **AI Gateway**.",
    },
    {
      id: "s4",
      step: 4,
      title: "Fast, reliable cloud systems.",
      body: "We run smooth deployments and cloud setups across **AWS, Azure, and Google Cloud**.",
    },
    {
      id: "s5",
      step: 5,
      title: "Always-on IT operations.",
      body: "Our team monitors servers, networks, and cloud health **24/7** so your business stays running.",
    },
    {
      id: "s6",
      step: 6,
      title: "Strong security at every layer.",
      body: "We find risks early, test defenses, and guard your cloud workloads with **Kaizen Defense**.",
    },
    {
      id: "s7",
      step: 7,
      title: "Clear tech roadmaps forward.",
      body: "We guide system upgrades and connect every capability to the flagship platforms below.",
    },
  ],

  system: {
    title: ["Seven strengths.", "One team."],
    body: "Software, data, AI, cloud, IT ops, security, and consulting working together seamlessly.",
    labels: [
      "Software & Products",
      "Data Engineering",
      "AI & ML",
      "Cloud & DevOps",
      "IT Infra Mgmt",
      "Cybersecurity",
      "IT Consulting",
    ],
  },

  result: {
    title: ["Built to work.", "Ready to scale."],
    cta: "See Our Products",
    note: "Scroll below to explore Ware Hub 360, Kaizen Care, Kaizen Defense & AI Gateway.",
  },

  productsSection: {
    eyebrow: "OUR PRODUCTS",
    title: "Enterprise Software Platforms. Built From Live Delivery Experience.",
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
        value: "Proprietary Platforms",
        label: "Ware Hub 360, Kaizen Care, Defense & AI Gateway",
      },
      {
        value: "Full-Stack Practice",
        label: "Software, Data, AI/ML, Cloud, Security, Infra & Consulting",
      },
      {
        value: "Bengaluru HQ",
        label: "Collaborating with teams across global markets",
      },
    ],
  },

  finalCta: {
    eyebrow: "PARTNER WITH KAIZENTRIX",
    title: ["Continuous Innovation.", "Global Impact."],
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
