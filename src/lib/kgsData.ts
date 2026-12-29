/**
 * @file Core KGS Company, Product & Learning Catalog
 * @module src/lib/kgsData
 * @description Central data module for KGS corporate info, products, programmes, industries, and client logos.
 */

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  builtFor: string[];
  badge: string;
  source?: "official" | "brochure";
}

export interface OfficialServiceItem {
  id: string;
  title: string;
  short: string;
  details: string;
  highlights: string[];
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
  name: "Kaizentrix Global Solutions Private Limited",
  shortName: "KGS",
  tagline: "Continuous Innovation. Global Impact.",
  motto: "Learn · Improve · Innovate",
  coreTriad: ["Products", "People", "Technology"],
  experienceYears: "10+",
  officialStory:
    'Our name combines "Kaizen", the Japanese philosophy of continuous improvement, with "-trix", an agent who achieves. We apply that approach to cloud infrastructure, cybersecurity, AI and software delivery, improving how technology supports day-to-day business.',
  officialTeamNote:
    "Our architects, security engineers and AI specialists work with clients to understand their systems and business priorities. We plan changes carefully, communicate progress and review results with the teams who use what we build.",
  aboutText:
    "Kaizentrix Global Solutions collaborates across enterprise delivery and group technology capabilities, alongside InfyStrat, StratNex and GTV Power Pvt. Ltd. for specialized infrastructure initiatives, applying continuous improvement to cloud, security, AI and software engineering.",
  // Verified Approved Homepage Metrics from https://www.kaizentrixglobal.com/
  officialMetrics: [
    { label: "Projects Delivered", value: "80+" },
    { label: "Security Score", value: "98%" },
    { label: "Uptime SLA", value: "99.9%" },
    { label: "Clients Served", value: "50+" },
  ],
  // Verified 10 Principles ("The Kaizentrix Way") - exact official order and wording
  principles: [
    {
      num: 1,
      title: "Customer First, Always",
      tagline: "Begin every decision with the customer in mind.",
      desc: "Start with the customer's needs. Check that each feature, process and commitment helps the people who use it. Ask for feedback and use it to improve the result.",
    },
    {
      num: 2,
      title: "Stay Curious",
      tagline: "Ask questions before making assumptions.",
      desc: "Understand why a problem exists before deciding how to solve it. Ask follow-up questions, test assumptions and make time to learn from colleagues and customers.",
    },
    {
      num: 3,
      title: "Take Initiative",
      tagline: "Notice problems and propose a next step.",
      desc: "Raise issues early and take responsibility for moving work forward. Propose a practical next step, involve the right people and follow through on what you agree.",
    },
    {
      num: 4,
      title: "Seek Better Ways",
      tagline: "Review how the work gets done.",
      desc: "Review established processes instead of assuming they are still the best option. Test small changes, compare the results and keep improvements that help the team.",
    },
    {
      num: 5,
      title: "Focus on Solutions",
      tagline: "Turn a problem into an action plan.",
      desc: "Describe the problem clearly, discuss possible solutions and agree on the next action. Make sure the plan has an owner and a way to check progress.",
    },
    {
      num: 6,
      title: "Own the Outcome",
      tagline: "Follow through on your commitments.",
      desc: "Stay involved from planning through delivery. Track commitments, communicate delays and help resolve issues rather than passing them on without a clear handover.",
    },
    {
      num: 7,
      title: "Build Trust Through Transparency",
      tagline: "Share progress, risks and uncertainties.",
      desc: "Be clear about what is working, what is not and what is still unknown. Share risks early so colleagues and customers have time to make informed decisions.",
    },
    {
      num: 8,
      title: "Strive for Excellence",
      tagline: "Check the details before delivery.",
      desc: "Review work against agreed requirements before handing it over. Test what matters, invite a second look and address issues that could affect the customer.",
    },
    {
      num: 9,
      title: "Make Decisions with Data",
      tagline: "Use evidence alongside experience.",
      desc: "Measure the things that matter and check whether changes improve results. Use experience to interpret the evidence, and be willing to revise an assumption.",
    },
    {
      num: 10,
      title: "Repeat What Works",
      tagline: "Document and share useful practices.",
      desc: "When a process works well, document the steps and share them with the team. Use that shared approach consistently and review it as requirements change.",
    },
  ],
  officialValues: [
    {
      title: "Continuous Improvement",
      desc: "We apply Kaizen through regular reviews, feedback and small improvements to our work and delivery processes.",
    },
    {
      title: "Client-First Mindset",
      desc: "We agree on your goals before choosing an approach and review progress against the outcomes that matter to your business.",
    },
    {
      title: "Practical Innovation",
      desc: "We evaluate AI, cloud-native tools and emerging technology against the problem at hand, rather than adopting tools for their own sake.",
    },
    {
      title: "Security by Design",
      desc: "We consider access controls, resilience, compliance and zero-trust principles during design, development and operations.",
    },
    {
      title: "Transparency & Trust",
      desc: "We share progress, risks and changes in scope openly so clients can make informed decisions throughout an engagement.",
    },
    {
      title: "Global Thinking, Local Execution",
      desc: "We consider the requirements of different markets while working closely with the people responsible for local delivery.",
    },
  ],
  groupEcosystem: [
    {
      name: "Kaizentrix Global Solutions (KGS)",
      role: "Product Development, Cloud, Cybersecurity, Data & AI, and Internships",
      badge: "Core Company",
    },
    {
      name: "InfyStrat",
      role: "IT Strategic Partner (Group Brochure Collaboration)",
      badge: "Strategic Partner",
    },
    {
      name: "StratNex",
      role: "An InfyStrat Company - Enterprise Advisory",
      badge: "Group Partner",
    },
    {
      name: "GTV Power Pvt. Ltd.",
      role: "Power Infrastructure & Data Center Setup Across India",
      badge: "Infrastructure Partner",
    },
  ],
  contact: {
    phone: "+91 91879 80031",
    tel: "080-23143355",
    combinedPhone: "080-23143355 / +91 91879 80031",
    hours: "Monday to Friday, 9am to 6pm",
    email: "enquiry@kaizentrixglobal.com",
    website: "www.kaizentrixglobal.com",
    address: "100 DC Complex, Chandra Layout, Vijayanagar, Bengaluru, Karnataka 560056",
    socials: {
      instagram: "https://instagram.com/KAIZENTRIX_GLOBAL_SOLUTIONS",
      linkedin: "https://linkedin.com/company/kaizentrix-global-solutions",
    },
  },
  globalPresence: [
    { country: "India", region: "Asia", role: "Bengaluru Headquarters & Delivery Hub" },
    { country: "United States", region: "North America", role: "Client Technology Operations" },
    { country: "Canada", region: "North America", role: "Digital Engineering Engagements" },
    { country: "Germany", region: "Europe", role: "European Technology Collaboration" },
    { country: "UAE", region: "Middle East", role: "MENA Regional Presence" },
    { country: "Egypt", region: "Middle East & Africa", role: "Regional Cloud & IT Support" },
    { country: "South Africa", region: "Africa", role: "Enterprise IT & BFSI Engagements" },
    { country: "Nigeria", region: "Africa", role: "Regional Telecom & Technology Services" },
    { country: "Kenya", region: "Africa", role: "East Africa Digital Projects" },
    { country: "Ethiopia", region: "Africa", role: "Regional Systems & Advisory" },
    { country: "Angola", region: "Africa", role: "Infrastructure & Enterprise Consulting" },
    { country: "Botswana", region: "Africa", role: "Industrial & Enterprise Engagements" },
    { country: "Australia", region: "Oceania", role: "APAC Client Collaboration" },
  ],
};

// Official /services catalog from https://www.kaizentrixglobal.com/services
export const KGS_OFFICIAL_SERVICES: OfficialServiceItem[] = [
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    short: "Plan cloud architecture, migrate applications and manage infrastructure as your business grows.",
    details:
      "Our certified engineers work with AWS, Azure and Google Cloud. We plan architecture, migrate workloads, build serverless applications and review cloud costs so infrastructure aligns with capacity, reliability and budget requirements.",
    highlights: ["AWS, Azure & GCP", "Workload Migration", "Serverless Architecture", "Cloud Cost Reviews"],
  },
  {
    id: "security",
    title: "Security & Compliance",
    short: "Assess security risks, monitor threats and put compliance requirements into practice.",
    details:
      "We provide threat modelling, penetration testing, zero-trust architecture and vulnerability monitoring. Our team helps organizations address requirements for SOC 2, HIPAA, GDPR and ISO 27001 with clear remediation priorities.",
    highlights: ["Threat Modelling", "Penetration Testing", "Zero-Trust Controls", "SOC 2 · ISO 27001 · GDPR"],
  },
  {
    id: "data-ai",
    title: "Data & AI Solutions",
    short: "Build data pipelines, predictive models and AI workflows for business tasks.",
    details:
      "We build data warehouses using Snowflake and BigQuery, develop predictive models and deploy custom language models and Agentic AI workflows, connecting data sources to reporting, analysis and process automation.",
    highlights: ["Snowflake & BigQuery", "Predictive Models", "Custom LLMs", "Agentic AI & AIOps"],
  },
  {
    id: "managed",
    title: "Managed IT Services",
    short: "24/7 proactive monitoring and support for your operations.",
    details:
      "Our Network Operations Centre (NOC) and Security Operations Centre (SOC) monitor systems around the clock, handling patch management and incident response while internal teams focus on product priorities.",
    highlights: ["24/7 NOC & SOC", "Patch Management", "Incident Response", "Operational Continuity"],
  },
  {
    id: "consulting",
    title: "Business Consulting",
    short: "Plan technology investments around business priorities.",
    details:
      "Through fractional CIO and CTO services, we review your technology stack, identify operational bottlenecks and develop a practical multi-year roadmap covering applications, infrastructure and operations.",
    highlights: ["Fractional CIO / CTO", "Architecture Reviews", "Bottleneck Analysis", "Technology Roadmaps"],
  },
  {
    id: "product-engineering",
    title: "Product Development & Engineering",
    short: "Design, build and test software from concept to launch.",
    details:
      "Working across discovery, UX design, architecture, development, QA testing and launch, our product managers, full-stack engineers and QA specialists build SaaS platforms, mobile applications, APIs and enterprise software.",
    highlights: ["Discovery & UX Design", "SaaS Platforms", "Mobile & Web APIs", "QA & Release Delivery"],
  },
];

// Official /products lineup from https://www.kaizentrixglobal.com/products
export const KGS_OFFICIAL_PRODUCTS = [
  {
    name: "Conversational AI",
    category: "AI & Engagement",
    desc: "Language-based assistants help support teams answer customer questions and make internal knowledge easier to find.",
  },
  {
    name: "Agentic AI",
    category: "Autonomous Systems",
    desc: "AI agents carry out multi-step tasks for teams that need to automate connected business workflows.",
  },
  {
    name: "SaaS Platforms",
    category: "Software",
    desc: "Custom software platforms support teams serving many users across locations, designed for concurrent use.",
  },
  {
    name: "Cloud Monitoring Dashboards",
    category: "Infrastructure",
    desc: "Operations teams can view system health across hybrid and multi-cloud environments from a single dashboard.",
  },
  {
    name: "Security Assessment Tools",
    category: "Cybersecurity",
    desc: "Security teams can scan for vulnerabilities and audit compliance to identify risks and prioritize corrective work.",
  },
  {
    name: "API & Integration Platforms",
    category: "Connectivity",
    desc: "Secure API gateways connect separate applications so engineering teams can exchange data and coordinate workflows.",
  },
  {
    name: "Subscription Managed Packages",
    category: "Managed Services",
    desc: "Tiered IT management packages give businesses a structured way to arrange ongoing technology support as needs evolve.",
  },
  {
    name: "Digital Training Programs",
    category: "Consulting",
    desc: "Technical learning modules help business teams build practical fluency in modern tools and engineering practices.",
  },
  {
    name: "AIOps",
    category: "Ops Automation",
    desc: "Machine learning helps IT operations teams detect, diagnose and respond to system events using operational telemetry.",
  },
];

// Active Brochure Product Showcases (from KGS Product Development brochure slide)
export const KGS_PRODUCTS: ProductItem[] = [
  {
    id: "wms",
    name: "WMS Application",
    tagline: "Warehouse Management System",
    description:
      "Digital warehouse flow from receiving through dispatch, built for inventory visibility, structured workflow control and smarter fulfillment.",
    features: [
      "Every Item Tracked across receiving and storage",
      "Every Move Connected between warehouse stages",
      "Inventory Visibility across active bins and lots",
      "Workflow Control for putaway, picking and packing",
      "Smarter Dispatch readiness and handoff",
    ],
    builtFor: ["Logistics Teams", "Supply Chain Managers", "Warehouse Operators"],
    badge: "Brochure Showcase · Logistics",
    source: "brochure",
  },
  {
    id: "kaizen-defense",
    name: "Kaizen Defense",
    tagline: "Unified Cloud Security & Threat Visibility",
    description:
      "Brings cloud security signals together so engineering and security teams can spot risks earlier and respond clearly.",
    features: [
      "See Threats Earlier across connected environments",
      "Secure Smarter with prioritized security posture views",
      "Unified Visibility across security controls",
      "Threat Detection and event triage workflows",
      "Continuous Security Posture review support",
    ],
    builtFor: ["Security Teams", "Cloud Platform Owners", "Compliance Leads"],
    badge: "Brochure Showcase · Cybersecurity",
    source: "brochure",
  },
  {
    id: "cloud-posture",
    name: "Cloud Posture Management & Assessment",
    tagline: "Multi-Cloud Readiness & Compliance Checks",
    description:
      "Evaluate cloud foundations across AWS, Microsoft Azure and Google Cloud to identify architectural gaps and prioritize improvements.",
    features: [
      "Multi-Cloud Strategy & Adoption alignment",
      "Smart Cloud Assessment across accounts and workloads",
      "Cloud Readiness Evaluation prior to migration",
      "Compliance & Security Readiness recommendations",
      "Clear next actions organized by risk and effort",
    ],
    builtFor: ["Cloud Architects", "Migration Leads", "Risk & Compliance Teams"],
    badge: "Brochure Showcase · Multi-Cloud",
    source: "brochure",
  },
  {
    id: "ai-gateway",
    name: "AI Gateway",
    tagline: "One Gateway for All Your AI Needs",
    description:
      "Provide teams with unified access to enterprise AI models and services behind request routing, policy guardrails and usage visibility.",
    features: [
      "One Gateway for AI across internal applications",
      "Unified Model Access for engineering teams",
      "Smart Request Routing across model providers",
      "Security & Guardrails around data and prompts",
      "Usage & Cost Visibility per team and workload",
    ],
    builtFor: ["AI Engineers", "Product Teams", "Technology Leaders"],
    badge: "Brochure Showcase · Generative AI",
    source: "brochure",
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
    subtitle: "Technical capability building through applied execution and mentor-guided project delivery.",
    pillars: [
      {
        title: "Technical Capability Building",
        description: "Develop role-specific technical skills across software engineering, cloud basics and structured coding practices.",
      },
      {
        title: "Applied Execution",
        description: "Apply concepts through practical assignments, code reviews and collaborative team workflows.",
      },
      {
        title: "End-to-End Project Delivery",
        description: "Build, test and document complete project implementations with mentor guidance.",
      },
    ],
    domainsOrModules: [
      {
        title: "Full-Stack Development",
        items: ["Python Full Stack (Django / Flask, REST APIs, Databases)", "Java Full Stack (Spring Boot, REST APIs, Databases)"],
      },
      {
        title: "AI / ML Engineering",
        items: ["Machine Learning Fundamentals", "Deep Learning & NLP", "Transformers & LLMs", "Generative AI Workflows"],
      },
      {
        title: "Data Engineering",
        items: ["Data Processing & ETL Pipelines", "SQL & Relational Modeling", "Apache Spark Concepts", "Cloud Data Foundations (AWS / Azure / GCP)"],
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
    subtitle: "Focused career preparation and practical project refinement alongside technology mentors.",
    pillars: [
      {
        title: "Industry Alignment",
        description: "Align existing technical foundations with engineering team expectations and delivery workflows.",
      },
      {
        title: "Focused Project Execution",
        description: "Work through a scoped technical assignment that demonstrates clear architecture and clean code.",
      },
      {
        title: "Career Readiness",
        description: "Strengthen project walkthroughs, technical communication and interview readiness.",
      },
    ],
    domainsOrModules: [
      {
        title: "Core Accelerator Modules",
        items: [
          "Agile Project Management & Blueprint Design",
          "Secure Software Architecture Principles",
          "Coding Standards & Testing Practices",
          "Cloud, DevOps & Operational Reliability",
          "Team Collaboration & Release Documentation",
        ],
      },
    ],
  },
];

export const KGS_PROGRESSION_LIFECYCLE = [
  { step: 1, name: "Onboard as Intern", description: "Structured orientation, track alignment and development environment setup." },
  { step: 2, name: "Role-based Training & Upskilling", description: "Core technical foundations guided by experienced practitioners." },
  { step: 3, name: "Project Work & Real Exposure", description: "Practical implementation on customer or internal technology assignments." },
  { step: 4, name: "Assessment & Industry Readiness", description: "Code reviews, technical feedback and project walkthroughs." },
  { step: 5, name: "Certification Support", description: "Completion credentials and portfolio documentation support." },
  { step: 6, name: "Industry-Ready Professional", description: "Prepared to discuss architecture and project outcomes in technical roles." },
];

export const KGS_TALENT_MODELS = [
  {
    id: "contract",
    title: "Contract Employment",
    tagline: "On Customer Assignments Under KGS Payroll",
    description:
      "Add experienced technology professionals to active customer assignments while employed under KGS payroll and governance.",
    benefits: ["Managed payroll & compliance", "Dedicated delivery coordination", "Flexible assignment duration"],
  },
  {
    id: "contract-to-hire",
    title: "Contract-to-Hire",
    tagline: "Pathway to Permanent Customer Employment",
    description:
      "Start on a contract engagement with the option to transition smoothly into permanent customer employment.",
    benefits: ["Practical mutual evaluation", "Structured onboarding support", "Smooth permanent transition option"],
  },
  {
    id: "permanent",
    title: "Permanent Hiring & Referrals",
    tagline: "Direct Hiring & Candidate Matching",
    description:
      "Match pre-screened candidates to permanent technical roles across software, cloud, cybersecurity and data engineering.",
    benefits: ["Skill-aligned screening", "Structured technical interviews", "Clear role & working-arrangement fit"],
  },
];

export const KGS_TALENT_ROLES = [
  {
    title: "AI & ML Engineers",
    desc: "Build and deploy custom LLMs, agentic workflows and predictive models tailored to business requirements.",
  },
  {
    title: "Cloud & DevOps Engineers",
    desc: "AWS, Azure and GCP specialists who architect, automate and manage cloud infrastructure.",
  },
  {
    title: "Cybersecurity Experts",
    desc: "Penetration testers, compliance specialists and SOC analysts helping protect digital assets.",
  },
  {
    title: "Full-Stack Developers",
    desc: "Frontend and backend engineers proficient in React, Node.js, Python, Java and modern SaaS platforms.",
  },
  {
    title: "Data Engineers & Analysts",
    desc: "Build data pipelines, organize warehouse data and create dashboards for reporting and analysis.",
  },
  {
    title: "IT Support & NOC Staff",
    desc: "Operations professionals monitoring systems, troubleshooting incidents and supporting uptime.",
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
    summary: "Secure digital banking channels, application modernization and compliance control alignment.",
  },
  {
    id: "telecom",
    name: "Telecommunications & Media",
    icon: "RadioTower",
    summary: "Service portals, API integrations, cloud monitoring and operational infrastructure support.",
  },
  {
    id: "retail",
    name: "Retail & Distribution",
    icon: "ShoppingCart",
    summary: "Inventory visibility, warehouse dispatch workflows and multi-location software systems.",
  },
  {
    id: "logistics",
    name: "Logistics, Travel & Hospitality",
    icon: "PlaneTakeoff",
    summary: "WMS Application workflows, receiving-to-dispatch tracking and system integrations.",
  },
  {
    id: "manufacturing",
    name: "Mining & Manufacturing",
    icon: "Factory",
    summary: "Operational data pipelines, reporting dashboards and reliable core applications.",
  },
  {
    id: "energy",
    name: "Energy, Oil & Gas",
    icon: "Flame",
    summary: "Infrastructure monitoring, compliance readiness and group power infrastructure alignment.",
  },
  {
    id: "government",
    name: "Government & Public Services",
    icon: "Building2",
    summary: "Digital service platforms, data engineering and security-by-design architecture.",
  },
];
