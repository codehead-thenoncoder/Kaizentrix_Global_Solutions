export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  builtFor: string[];
  badge: string;
}

export interface ProgramTrack {
  id: string;
  code: string;
  name: string;
  duration: string;
  badge: string;
  type: string;
  subtitle: string;
  pillars: {
    title: string;
    description: string;
  }[];
  domainsOrModules: {
    title: string;
    items: string[];
  }[];
}

export const KGS_COMPANY_INFO = {
  name: "Kaizentrix Global Solutions Pvt. Ltd.",
  shortName: "KGS",
  tagline: "Continuous Innovation, Global Impact",
  motto: "LEARN. BUILD. INNOVATE. DEPLOY.",
  coreTriad: ["People", "Technology", "Products"],
  experienceYears: "11+",
  aboutText:
    "As a group of companies with over 11 years of technology expertise, Kaizentrix Global Solutions, InfyStrat and StratNex collaborate with industry partners to develop customer-centric products and innovative solutions globally. Additionally, our group's capabilities also extend to Power Infrastructure and Data Center Setup through GTV Power Pvt. Ltd., across India. Driven by collaboration and continuous improvement, we evolve with customer needs to deliver lasting value through technology and engineering excellence.",
  principles: [
    { num: 1, title: "Customer First, Always", desc: "Prioritize client success and tangible ROI in every deliverable." },
    { num: 2, title: "Own the Outcome", desc: "Accountability from initial blueprint through production release." },
    { num: 3, title: "Stay Curious", desc: "Relentlessly explore next-generation tech, AI, and systems architecture." },
    { num: 4, title: "Build Trust Through Transparency", desc: "Clear communication, honest milestones, and reliable execution." },
    { num: 5, title: "Take Initiative", desc: "Proactively solve emerging technical bottlenecks before they impact users." },
    { num: 6, title: "Strive for Excellence", desc: "Code quality, resilient design, and world-class craft standards." },
    { num: 7, title: "Seek Better Ways", desc: "Continuous improvement (Kaizen) applied to engineering workflows." },
    { num: 8, title: "Make Decisions with Data", desc: "Empirical benchmarking, telemetry, and metrics-driven architecture." },
    { num: 9, title: "Focus on Solutions", desc: "Action-oriented problem solving over bureaucratic overhead." },
    { num: 10, title: "Repeat What Works", desc: "Standardize best practices, modular components, and reusable patterns." },
  ],
  groupEcosystem: [
    {
      name: "Kaizentrix Global Solutions (KGS)",
      role: "Core Technology, Digital Products & Capability Center",
      badge: "Parent Entity",
    },
    {
      name: "InfyStrat",
      role: "Your IT Strategic Partner",
      badge: "Strategic Partner",
    },
    {
      name: "StratNex",
      role: "An InfyStrat Company — Enterprise Advisory",
      badge: "Enterprise Tech",
    },
    {
      name: "GTV Power Pvt. Ltd.",
      role: "Power Infrastructure & Data Center Setup Across India",
      badge: "Infrastructure Partner",
    },
  ],
  contact: {
    phone: "+91 9187980031",
    tel: "080-23143355",
    email: "enquiry@kaizentrixglobal.com",
    website: "www.kaizentrixglobal.com",
    address: "100, DC Complex, 80 Feet Rd, Nagarbhavi 1st Stage, Chandra Layout, Vijayanagar, Bengaluru, 560040",
    socials: {
      instagram: "https://instagram.com/KAIZENTRIX_GLOBAL_SOLUTIONS",
      linkedin: "https://linkedin.com/company/kaizentrix-global-solutions",
    },
  },
  globalPresence: [
    { country: "India", region: "Asia", role: "Global HQ & Technology Innovation Center (Bengaluru)" },
    { country: "United States", region: "North America", role: "Enterprise Client Solutions" },
    { country: "Canada", region: "North America", role: "Digital Engineering Operations" },
    { country: "Germany", region: "Europe", role: "European Delivery & Industry 4.0 Hub" },
    { country: "UAE", region: "Middle East", role: "MENA Regional Business Operations" },
    { country: "Egypt", region: "Middle East & Africa", role: "Regional Cloud & Support Services" },
    { country: "South Africa", region: "Africa", role: "Enterprise IT & Financial Services" },
    { country: "Nigeria", region: "Africa", role: "Fintech & Telecom Solutions Hub" },
    { country: "Kenya", region: "Africa", role: "East Africa Digital Transformation" },
    { country: "Ethiopia", region: "Africa", role: "Public Sector & Infrastructure Services" },
    { country: "Angola", region: "Africa", role: "Energy & Telecommunications Consulting" },
    { country: "Botswana", region: "Africa", role: "Mining & Enterprise Solutions" },
    { country: "Australia", region: "Oceania", role: "APAC Client Engagements" },
  ],
};

export const KGS_PRODUCTS: ProductItem[] = [
  {
    id: "wms",
    name: "WMS Application",
    tagline: "Warehouse Management System",
    description: "Digital warehouse flow from inbound to dispatch with end-to-end operational traceability.",
    features: [
      "Every Item Tracked with real-time barcode/RFID scanning",
      "Every Move Connected across multi-warehouse logistics",
      "Full Inventory Visibility with dynamic stock replenishment alerts",
      "Automated Workflow Control & workforce task allocation",
      "Smarter Dispatch optimization minimizing dwell times",
    ],
    builtFor: ["Logistics Teams", "Supply Chain Directors", "Warehouse Operators"],
    badge: "Enterprise Logistics",
  },
  {
    id: "kaizen-defense",
    name: "Kaizen Defense",
    tagline: "Unified Cloud Security & Threat Visibility",
    description: "Security signals from your cloud environments in one place, so teams see threats early and act on them quickly.",
    features: [
      "See Threats Earlier with 24/7 autonomous telemetry monitoring",
      "Secure Smarter with AI-prioritized risk scoring",
      "Unified Visibility across multi-cloud tenant surfaces",
      "Automated Threat Detection & zero-day anomaly triggers",
      "Continuous Security Posture compliance hardening",
    ],
    builtFor: ["Security Operations (SOC)", "Cloud Platform Owners", "DevSecOps Teams"],
    badge: "Cloud Cybersecurity",
  },
  {
    id: "cloud-posture",
    name: "Cloud Posture Management & Assessment",
    tagline: "Multi-Cloud Readiness & Compliance Checks",
    description: "Evaluate your cloud foundation across AWS, Microsoft Azure, and Google Cloud. Identify gaps and get clear actionable recommendations.",
    features: [
      "Multi-Cloud Strategy & Architecture Adoption benchmarks",
      "Smart Cloud Assessment with automated readiness scoring",
      "Cloud Readiness Evaluation mapped to CIS & SOC2 frameworks",
      "Compliance & Security Readiness with evidence-backed remediation",
      "Cost Optimization & idle workload identification",
    ],
    builtFor: ["Enterprise Architects", "Migration Leads", "Risk & Compliance Teams"],
    badge: "Multi-Cloud Governance",
  },
  {
    id: "ai-gateway",
    name: "AI Gateway",
    tagline: "One Gateway for All Your AI Needs",
    description: "Access multiple AI models and services through a single, secure, cost-controlled enterprise platform.",
    features: [
      "One Gateway for AI with unified REST/gRPC API integration",
      "Unified Model Access across OpenAI, Anthropic, Gemini & Open Source",
      "Smart Request Routing based on latency, model capability & cost",
      "Security & Guardrails with PII redaction and policy enforcement",
      "Usage & Cost Visibility with granular token analytics & quota caps",
    ],
    builtFor: ["AI Engineers", "Product Engineering Teams", "Enterprise CTOs"],
    badge: "Generative AI Platform",
  },
];

export const KGS_PROGRAMS: ProgramTrack[] = [
  {
    id: "cwdp",
    code: "CWDP",
    name: "Corporate Workforce Development Program",
    duration: "6 Months",
    badge: "Structured Development Pathway",
    type: "Customer Projects Track",
    subtitle: "A stronger technical foundation and live commercial project experience.",
    pillars: [
      {
        title: "Technical Capability Building",
        description: "Develop role-specific technical skills, modern design patterns, and industry-aligned competencies from ground up.",
      },
      {
        title: "Applied Execution",
        description: "Apply skills through practical weekly sprint assignments, code reviews, and real-world implementation challenges.",
      },
      {
        title: "End-to-End Project Delivery",
        description: "Build, test, containerize, and deploy full commercial projects ready for client review and production release.",
      },
    ],
    domainsOrModules: [
      {
        title: "Full-Stack Development",
        items: ["Python Full Stack (Django, FastAPI, React)", "Java Full Stack (Spring Boot, Microservices, React/Next)"],
      },
      {
        title: "AI / ML Engineering",
        items: ["AI/ML Fundamentals & Math", "Deep Learning & NLP", "Transformers & LLMs", "Generative AI & Agent Workflows"],
      },
      {
        title: "Data Engineering",
        items: ["Data Processing & ETL Pipelines", "Database Management & SQL", "Database Querying & Optimization", "Business Intelligence (BI) & Dashboards"],
      },
    ],
  },
  {
    id: "csap",
    code: "CSAP",
    name: "Corporate Skill Accelerator Program",
    duration: "1 Month",
    badge: "Intensive Career Accelerator",
    type: "In-House Projects Track",
    subtitle: "Stronger career positioning and accelerated job readiness for ambitious engineers.",
    pillars: [
      {
        title: "Advanced Industry Alignment",
        description: "Refine existing developer skills against real-world technical expectations and target-role enterprise requirements.",
      },
      {
        title: "High-Impact Project Execution",
        description: "Apply skills to a focused, high-throughput industry project and demonstrate practical engineering problem-solving.",
      },
      {
        title: "Career Acceleration & Professional Readiness",
        description: "Strengthen technical portfolio, mock interview performance, system design communication, and professional positioning.",
      },
    ],
    domainsOrModules: [
      {
        title: "Core Accelerator Modules",
        items: [
          "Agile Project Management & Blueprint Design",
          "Secure & Scalable Software Architecture",
          "Professional Coding Standards & QA Automation",
          "Cloud, DevOps & Live System Reliability",
          "Client Collaboration & Release Management",
        ],
      },
    ],
  },
];

export const KGS_PROGRESSION_LIFECYCLE = [
  { step: 1, name: "Onboard as Intern", description: "Structured orientation, cohort matching, and tooling setup." },
  { step: 2, name: "Role-based Training & Upskilling", description: "Deep-dive curriculum led by senior industry engineers." },
  { step: 3, name: "Project Work & Real Exposure", description: "Hands-on participation in live customer or in-house sprint cycles." },
  { step: 4, name: "Assessment & Industry Readiness", description: "System design evaluations, code audits, and behavioral reviews." },
  { step: 5, name: "Certification Support", description: "Verified credential issuance and portfolio showcase verification." },
  { step: 6, name: "Industry-Ready Professional", description: "Deployment into client partner networks or KGS engineering rosters." },
];

export const KGS_TALENT_MODELS = [
  {
    id: "contract",
    title: "Contract Employment",
    tagline: "On Customer Assignments Under KGS Payroll",
    description: "Work directly on high-impact customer assignments while fully employed under KGS payroll with full benefits, governance, and support.",
    benefits: ["Compliant payroll & insurance", "Dedicated technical mentor", "Smooth transition between engagements"],
  },
  {
    id: "contract-to-hire",
    title: "Contract-to-Hire",
    tagline: "Pathway to Permanent Client Employment",
    description: "Start on a structured contract engagement with pre-agreed evaluation milestones to transition seamlessly to permanent customer payroll.",
    benefits: ["De-risked mutual evaluation", "Continuous performance feedback", "Direct client sponsorship"],
  },
  {
    id: "permanent",
    title: "Permanent Hiring & Referrals",
    tagline: "Direct Access to Enterprise Roles",
    description: "Access curated full-time positions across our prestigious network of enterprise customers through targeted referrals and direct placement.",
    benefits: ["Pre-screened verified openings", "Fast-tracked interview loops", "Negotiation & onboarding guidance"],
  },
];

export const KGS_PARTNER_LOGOS = [
  "TCS", "Infosys", "HCL", "IBM", "LG", "Mphasis",
  "Sonata", "Microsoft", "Oracle", "Accenture", "Toyota", "HDFC Bank",
  "Adobe", "Flipkart", "Amazon.in", "LTIMindtree", "Capgemini", "HP",
  "Reliance", "NTT DATA", "Wipro", "NVIDIA", "BMW", "Cisco",
  "Tata", "Dell", "Tech Mahindra", "Cognizant", "Deloitte", "Hexaware",
  "PwC", "J.P. Morgan", "Philips", "T-Systems"
];

export const KGS_VERIFIED_CLIENTS = [
  { name: "Standard Bank", industry: "BFSI" },
  { name: "MTN", industry: "Telecom" },
  { name: "STANLIB", industry: "Asset Management" },
  { name: "Nedbank Group", industry: "Banking" },
  { name: "W1TTY", industry: "Fintech" },
  { name: "American Hospital Clinics", industry: "Healthcare" },
  { name: "Media City Qatar", industry: "Media & Broadcast" },
  { name: "Mind Stream", industry: "Technology" },
  { name: "Old Mutual", industry: "Insurance" },
  { name: "MOSIP", industry: "Identity Infrastructure" },
  { name: "Syngene", industry: "Biopharma" },
  { name: "Ooredoo", industry: "Telecom" },
  { name: "AirtelTigo", industry: "Telecom" },
  { name: "Liberty", industry: "Financial Services" },
  { name: "Salam Technology", industry: "Digital Transformation" },
  { name: "Sequence Cyber", industry: "Cybersecurity" },
];

export const KGS_INDUSTRIES = [
  {
    id: "bfsi",
    name: "Banking, Financial Services & Insurance (BFSI)",
    icon: "Landmark",
    summary: "Secure digital banking channels, transaction routing, and compliance posture management.",
  },
  {
    id: "telecom",
    name: "Telecommunications & Media",
    icon: "RadioTower",
    summary: "High-throughput streaming, billing systems, subscriber portals, and infrastructure automation.",
  },
  {
    id: "retail",
    name: "Retail & Distribution",
    icon: "ShoppingCart",
    summary: "Omnichannel inventory synchronization, smart dispatch, and supply chain tracking.",
  },
  {
    id: "logistics",
    name: "Logistics, Travel & Hospitality",
    icon: "PlaneTakeoff",
    summary: "Warehouse management systems, real-time freight monitoring, and booking engines.",
  },
  {
    id: "manufacturing",
    name: "Mining & Manufacturing",
    icon: "Factory",
    summary: "Industrial IoT integration, predictive maintenance, and operational process control.",
  },
  {
    id: "energy",
    name: "Energy, Oil & Gas",
    icon: "Flame",
    summary: "Grid monitoring, field asset tracking, and safety compliance platforms.",
  },
  {
    id: "government",
    name: "Government & Public Services",
    icon: "Building2",
    summary: "Citizen identity infrastructure, digital governance portals, and public registry modernization.",
  },
];
