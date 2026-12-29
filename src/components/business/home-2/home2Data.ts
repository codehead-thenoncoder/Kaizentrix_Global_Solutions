/**
 * @file Business Home-2 Data Definitions
 * @module src/components/business/home-2/home2Data
 * @description Typed content catalog for /business/home-2 components.
 */

import { KGS_BUSINESS_DATA, type ProductShowcaseItem } from "../kgsBusinessData";

export type Home2ProductId = ProductShowcaseItem["id"];

export type Home2CompetencyId =
  | "software-product"
  | "data-engineering"
  | "ai-ml"
  | "cloud-devops"
  | "it-consulting"
  | "talent-acquisition"
  | "corporate-learning"
  | "it-infrastructure"
  | "cybersecurity";

export interface CompetencyWorkbenchNode {
  id: string;
  step: string;
  title: string;
  detail: string;
  tools: string[];
  output: string;
}

export interface CompetencyStreamVariant {
  id: string;
  label: string;
  subtitle: string;
  nodes: CompetencyWorkbenchNode[];
}

export interface Home2CompetencyItem {
  id: Home2CompetencyId;
  code: string;
  tier: "core" | "other";
  tierLabel: string;
  title: string;
  shortTitle: string;
  navCue: string;
  headline: string;
  summary: string;
  businessImpact: string;
  image: string;
  imageAlt: string;
  connectedProductId?: Home2ProductId;
  connectedProductName?: string;
  keyRoles: string[];
  deliverables: string[];
  proofHighlight?: string;
  streams: CompetencyStreamVariant[];
}

export interface Home2ProductItem extends ProductShowcaseItem {
  code: string;
  problemSolved: string;
  outcomeSummary: string;
  detailHref: string;
  workflowFlow: string[];
  domainLabel: string;
  visualImage: string;
}

export const HOME2_HERO = {
  eyebrow: "KAIZENTRIX GLOBAL SOLUTIONS",
  titleTop: "Engineering Depth.",
  titleHighlight: "Enterprise Scale.",
  subtext:
    "Three core software, data, and AI disciplines backed by six enterprise cloud, security, consulting, and talent capabilities.",
  primaryCta: {
    label: "Explore Competencies",
    href: "#how",
  },
  secondaryCta: {
    label: "Book Consultation",
  },
} as const;

export const HOME2_COMPETENCIES: Home2CompetencyItem[] = [
  // =========================================================================
  // CORE COMPETENCIES (01 - 03)
  // =========================================================================
  {
    id: "software-product",
    code: "01",
    tier: "core",
    tierLabel: "Core Discipline",
    title: "Software & Product Development",
    shortTitle: "Software & Product",
    navCue: "Full-stack apps & APIs",
    headline: "Full-lifecycle product engineering shaped around daily operations.",
    summary:
      "We architect, build, and modernize web platforms, enterprise APIs, and proprietary software products through disciplined Scrum sprints across Python and Java full-stack ecosystems.",
    businessImpact:
      "Replaces scattered spreadsheets and manual handoffs with role-gated workflows, clean APIs, and automated regression checks.",
    image: "/images/competencies/software-product.jpg",
    imageAlt: "Software product engineering team building enterprise applications",
    connectedProductId: "ware-hub-360",
    connectedProductName: "Ware Hub 360 & Kaizen Care",
    keyRoles: [
      "Full Stack Engineer",
      "Python / Java Developer",
      "API & Microservices Engineer",
      "Automation Engineer",
    ],
    deliverables: [
      "Production web & SaaS platforms",
      "Versioned REST & microservice APIs",
      "Automated CI/CD & QA pipelines",
    ],
    streams: [
      {
        id: "python-stream",
        label: "Python Full Stack",
        subtitle: "Rapid product engineering with Django, REST APIs, React.js, and AI-enabled services.",
        nodes: [
          {
            id: "py-fe",
            step: "01 Interface",
            title: "Frontend Experience",
            detail: "Responsive, component-driven web interfaces engineered for daily operator clarity.",
            tools: ["HTML5", "CSS3", "JavaScript", "React.js"],
            output: "Accessible multi-device UI views",
          },
          {
            id: "py-be",
            step: "02 Logic",
            title: "Backend & APIs",
            detail: "Modular business services, strict request validation, and clean microservice boundaries.",
            tools: ["Python", "Django", "DRF", "REST API"],
            output: "Versioned service endpoints",
          },
          {
            id: "py-db",
            step: "03 Persistence",
            title: "Relational Data Layer",
            detail: "Transactional schemas engineered for inventory accuracy, audit trails, and fast queries.",
            tools: ["MySQL", "SQL", "Migrations"],
            output: "Normalized operational store",
          },
          {
            id: "py-cicd",
            step: "04 Delivery",
            title: "Cloud, CI/CD & AI",
            detail: "Containerized builds, automated testing gates, and intelligent workflow helpers.",
            tools: ["Docker", "Kubernetes", "GitHub Actions", "LangChain"],
            output: "Zero-downtime production releases",
          },
        ],
      },
      {
        id: "java-stream",
        label: "Java Full Stack",
        subtitle: "Enterprise-grade Spring Boot microservices built for high-concurrency business workloads.",
        nodes: [
          {
            id: "jv-fe",
            step: "01 Interface",
            title: "Enterprise Web Client",
            detail: "Structured operator portals and role-gated workflows built on React and web standards.",
            tools: ["React.js", "JavaScript", "HTML5", "CSS3"],
            output: "Role-based enterprise portal",
          },
          {
            id: "jv-be",
            step: "02 Logic",
            title: "Spring Microservices",
            detail: "Fault-tolerant Java backend services built for high throughput and clean domain boundaries.",
            tools: ["Java", "Spring Boot", "Spring MVC", "Hibernate"],
            output: "Scalable microservice cluster",
          },
          {
            id: "jv-cloud",
            step: "03 Cloud",
            title: "Multi-Cloud & IAM",
            detail: "Secure deployment across major cloud providers with centralized identity and secrets control.",
            tools: ["AWS", "Azure", "Google Cloud", "IAM"],
            output: "Hardened production runtime",
          },
          {
            id: "jv-ai",
            step: "04 Automation",
            title: "CI/CD & AI Deployment",
            detail: "Automated build pipelines paired with AI-assisted diagnostics and Java LLM integration.",
            tools: ["Jenkins", "GitLab CI", "Docker", "LangChain"],
            output: "Verified enterprise rollout",
          },
        ],
      },
    ],
  },
  {
    id: "data-engineering",
    code: "02",
    tier: "core",
    tierLabel: "Core Discipline",
    title: "Data Engineering",
    shortTitle: "Data Engineering",
    navCue: "Pipelines, warehouses & BI",
    headline: "Trusted data pipelines from raw ingestion to live decisions.",
    summary:
      "We build governed ETL and ELT pipelines, cloud data warehouses, distributed transformations, and executive analytics layers that unify scattered operational records.",
    businessImpact:
      "Eliminates siloed reporting delays by converting raw streaming events and batch extracts into clean, query-ready warehouse models.",
    image: "/images/competencies/data-ai-gateway.jpg",
    imageAlt: "Data engineering pipelines and cloud analytics infrastructure",
    keyRoles: [
      "Data Engineer",
      "Python Data Engineer",
      "ETL / ELT Developer",
      "Analytics Engineer",
    ],
    deliverables: [
      "Streaming & batch ingestion pipelines",
      "Cloud data warehouse architecture",
      "Executive BI & self-serve dashboards",
    ],
    streams: [
      {
        id: "data-pipeline",
        label: "End-to-End Pipeline",
        subtitle: "Trace data flow from multi-source ingestion through cloud warehousing and BI activation.",
        nodes: [
          {
            id: "de-ingest",
            step: "01 Ingest",
            title: "Multi-Source Ingestion",
            detail: "Capture operational events and partner feeds reliably from APIs, databases, and streams.",
            tools: ["REST APIs", "Apache Kafka", "Apache NiFi", "Airbyte"],
            output: "Validated raw landing zone",
          },
          {
            id: "de-store",
            step: "02 Warehouse",
            title: "Cloud Data Storage",
            detail: "Organize high-volume analytical datasets across elastic cloud warehouse platforms.",
            tools: ["Snowflake", "BigQuery", "Redshift", "MySQL"],
            output: "Partitioned analytical warehouse",
          },
          {
            id: "de-transform",
            step: "03 Transform",
            title: "Processing & Modeling",
            detail: "Clean, deduplicate, and model domain entities with testable SQL and Spark jobs.",
            tools: ["Apache Spark", "PySpark", "Pandas", "dbt"],
            output: "Governed curated data marts",
          },
          {
            id: "de-viz",
            step: "04 Activate",
            title: "Analytics & BI",
            detail: "Surface live KPIs and automate pipeline testing with CI/CD workflows.",
            tools: ["Power BI", "Tableau", "Looker", "Metabase"],
            output: "Decision-ready business dashboards",
          },
        ],
      },
    ],
  },
  {
    id: "ai-ml",
    code: "03",
    tier: "core",
    tierLabel: "Core Discipline",
    title: "Artificial Intelligence (AI) & Machine Learning (ML)",
    shortTitle: "AI & Machine Learning",
    navCue: "Agentic AI, RAG & MLOps",
    headline: "Production AI systems governed with security and guardrails.",
    summary:
      "From statistical modeling and computer vision to generative AI agents, RAG pipelines, and full MLOps lifecycles, we engineer intelligence that integrates cleanly into enterprise workflows.",
    businessImpact:
      "Prevents brittle AI prototypes by enforcing model evaluation, centralized vendor routing, and OWASP LLM security controls.",
    image: "/images/industries/telecom-network.jpg",
    imageAlt: "AI and machine learning systems topology",
    connectedProductId: "ai-gateway",
    connectedProductName: "AI Gateway",
    keyRoles: [
      "AI / ML Engineer",
      "Generative AI & RAG Engineer",
      "AI Agent Developer",
      "MLOps Engineer",
    ],
    deliverables: [
      "Governed LLM & RAG integrations",
      "Custom ML & vision models",
      "Automated MLOps & guardrails",
    ],
    streams: [
      {
        id: "ai-stack",
        label: "Intelligence Lifecycle",
        subtitle: "Four integrated engineering phases taking models from training to governed production.",
        nodes: [
          {
            id: "ai-ml-core",
            step: "01 Core ML",
            title: "Foundations & Deep Learning",
            detail: "Predictive modeling, NLP, and vision architectures built on validated feature pipelines.",
            tools: ["Python", "PyTorch", "TensorFlow", "Scikit-learn"],
            output: "Evaluated domain models",
          },
          {
            id: "ai-genai",
            step: "02 GenAI",
            title: "RAG & Autonomous Agents",
            detail: "Multi-step reasoning agents and retrieval pipelines grounded on enterprise knowledge.",
            tools: ["LangChain", "LlamaIndex", "AI Agents", "Prompting"],
            output: "Context-grounded assistants",
          },
          {
            id: "ai-mlops",
            step: "03 MLOps",
            title: "Lifecycle & Serving",
            detail: "Reproducible experiment tracking, dataset versioning, and scalable container serving.",
            tools: ["MLflow", "Kubeflow", "DVC", "Kubernetes"],
            output: "Monitored model endpoints",
          },
          {
            id: "ai-resp",
            step: "04 Trust",
            title: "Responsible AI & Security",
            detail: "Explainability, prompt filtering, and compliance alignment before any output reaches users.",
            tools: ["SHAP", "LIME", "Guardrails AI", "OWASP LLM"],
            output: "Auditable, policy-safe AI",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // OTHER COMPETENCIES (04 - 09) - SURFACED DIRECTLY IN CAPABILITIES BENTO
  // =========================================================================
  {
    id: "cloud-devops",
    code: "04",
    tier: "other",
    tierLabel: "Enterprise Capability",
    title: "Cloud Competencies & DevOps",
    shortTitle: "Cloud & DevOps",
    navCue: "Multi-cloud & CI/CD",
    headline: "Resilient multi-cloud infrastructure and automated release pipelines.",
    summary:
      "Migrate, containerize, and automate workloads across AWS, Microsoft Azure, and Google Cloud with Kubernetes orchestration and zero-downtime CI/CD.",
    businessImpact:
      "Removes manual deployment bottlenecks with reproducible infrastructure and predictable cloud spend.",
    image: "/images/competencies/cloud-devops-infra.jpg",
    imageAlt: "Multi-cloud engineering and DevOps operations",
    proofHighlight: "AWS, Azure & GCP · Docker & Kubernetes · Jenkins / GitHub Actions / GitLab CI",
    keyRoles: ["Cloud & DevOps Engineer", "Platform Automation Engineer"],
    deliverables: [
      "Multi-cloud architecture across AWS, Azure & GCP",
      "Containerized Kubernetes & Docker runtime",
    ],
    streams: [],
  },
  {
    id: "cybersecurity",
    code: "05",
    tier: "other",
    tierLabel: "Enterprise Capability",
    title: "Cybersecurity",
    shortTitle: "Cybersecurity",
    navCue: "Cloud posture & AI security",
    headline: "Continuous cloud posture protection and zero-trust controls.",
    summary:
      "Protect cloud workloads, enterprise APIs, and LLM pipelines via posture audits, IAM hardening, threat triage, OWASP LLM Top 10 checks, and our Kaizen Defense platform.",
    businessImpact:
      "Turns fragmented alerts into prioritized, owner-assigned remediation workflows.",
    image: "/images/competencies/cybersecurity-defense.jpg",
    imageAlt: "Cybersecurity posture monitoring and cloud defense",
    connectedProductId: "kaizen-defense",
    connectedProductName: "Kaizen Defense",
    proofHighlight: "Cloud Posture · Zero-Trust IAM · OWASP LLM Top 10 · Guardrails AI",
    keyRoles: ["Cloud Security Engineer", "AI Security Analyst"],
    deliverables: [
      "Multi-cloud posture & IAM hardening",
      "Prioritized threat triage & compliance checks",
    ],
    streams: [],
  },
  {
    id: "talent-acquisition",
    code: "06",
    tier: "other",
    tierLabel: "Enterprise Capability",
    title: "Talent Acquisition & Placement Services",
    shortTitle: "Talent & Placement",
    navCue: "Hire, train & deploy teams",
    headline: "Company-led Hire, Train, and Deploy engineering pods.",
    summary:
      "Source, technically screen, immerse on live KGS initiatives, and deploy Forward Deployed Engineers, AI Integration Engineers, Data Engineers, and Python/Java Full Stack teams.",
    businessImpact:
      "Cuts onboarding ramp time by deploying engineers already calibrated on real Scrum delivery.",
    image: "/images/services/engineering-pod.jpg",
    imageAlt: "Engineering talent collaborating on live delivery projects",
    proofHighlight: "Hire · Train · Deploy | FDE, AI Integration, Applied AI, Data & Full Stack",
    keyRoles: [
      "Forward Deployed Engineer (FDE)",
      "AI Integration Engineer",
      "Full Stack (Python / Java)",
    ],
    deliverables: [
      "Vetted project-ready engineering pods",
      "Company-led Hire-Train-Deploy outsourcing",
    ],
    streams: [],
  },
  {
    id: "corporate-learning",
    code: "07",
    tier: "other",
    tierLabel: "Enterprise Capability",
    title: "Corporate Learning & Development Program",
    shortTitle: "Corporate L&D",
    navCue: "CWDP, CSAP & TechTalk Friday",
    headline: "Structured enterprise upskilling and client-readiness immersion.",
    summary:
      "Intensive project pathways including CWDP (6 Months) and CSAP (1 Month), 15-Day Client Readiness training, and monthly KGS TechTalk Friday sessions with leaders from Microsoft for Startups, American Express, Red Hat, Maersk, and ABinBev.",
    businessImpact:
      "Bridges academic theory and enterprise engineering discipline, communication, and security hygiene.",
    image: "/images/competencies/talent-corporate-ld.jpg",
    imageAlt: "Corporate learning and technology workshop at KGS",
    proofHighlight: "CWDP (6 Months) · CSAP (1 Month) · 15-Day Readiness · TechTalk Friday",
    keyRoles: ["CWDP Engineering Cohort", "CSAP Accelerator"],
    deliverables: [
      "CWDP 6-month live product immersion",
      "Monthly TechTalk Friday industry mentorship",
    ],
    streams: [],
  },
  {
    id: "it-consulting",
    code: "08",
    tier: "other",
    tierLabel: "Enterprise Capability",
    title: "IT Consulting Services",
    shortTitle: "IT Consulting",
    navCue: "Architecture & global advisory",
    headline: "Pragmatic architecture strategy backed by global group delivery.",
    summary:
      "Partner with enterprise leadership on system audits, legacy modernization roadmaps, and cross-border execution coordinated with StratNex (India) and InfyStrat (South Africa).",
    businessImpact:
      "Aligns business milestones with realistic technical sequencing and architecture governance.",
    image: "/images/competencies/sprint-delivery.jpg",
    imageAlt: "IT consulting and architecture planning session",
    proofHighlight: "System Audits · Modernization Roadmaps · StratNex & InfyStrat Synergy",
    keyRoles: ["Solution Architect", "Enterprise IT Advisor"],
    deliverables: [
      "System architecture & bottleneck audits",
      "Phased legacy-to-cloud roadmaps",
    ],
    streams: [],
  },
  {
    id: "it-infrastructure",
    code: "09",
    tier: "other",
    tierLabel: "Enterprise Capability",
    title: "IT Infrastructure Management",
    shortTitle: "IT Infrastructure",
    navCue: "24/7 operations & data centres",
    headline: "Continuous infrastructure reliability from NOC to data centre.",
    summary:
      "Unite 24/7 hybrid systems monitoring and incident response with Power Infrastructure and Data Centre solutions delivered alongside group partner GTV Power Pvt. Ltd. (11+ years across India).",
    businessImpact:
      "Protects operational continuity across software telemetry, hybrid networks, and physical facility power.",
    image: "/images/services/managed-noc.jpg",
    imageAlt: "24/7 IT infrastructure monitoring and data centre operations",
    proofHighlight: "24/7 Hybrid NOC · GTV Power Pvt. Ltd. (11+ Yrs Power & Data Centres)",
    keyRoles: ["NOC Reliability Lead", "Infrastructure Engineer"],
    deliverables: [
      "24/7 operational monitoring & patching",
      "Data centre & power infra via GTV Power",
    ],
    streams: [],
  },
];

export const HOME2_EXECUTION_PHASES = [
  {
    num: "01",
    title: "Diagnose",
    detail: "Inspect manual handoffs and legacy bottlenecks with domain leads.",
  },
  {
    num: "02",
    title: "Structure",
    detail: "Define operator queues, permissions, and clean data contracts.",
  },
  {
    num: "03",
    title: "Architect",
    detail: "Design modular services, cloud topology, AI guardrails, and IAM.",
  },
  {
    num: "04",
    title: "Build",
    detail: "Ship production full-stack, data, and AI modules with vetted pods.",
  },
  {
    num: "05",
    title: "Harden",
    detail: "Verify regression stability, cloud security posture, and load safety.",
  },
  {
    num: "06",
    title: "Sustain",
    detail: "Operate 24/7 infrastructure and enable client teams via CWDP/CSAP.",
  },
] as const;

export const HOME2_PRODUCTS: Home2ProductItem[] =
  KGS_BUSINESS_DATA.productsSection.products.map((product) => {
    const metaMap: Record<
      Home2ProductId,
      {
        code: string;
        problemSolved: string;
        outcomeSummary: string;
        detailHref: string;
        workflowFlow: string[];
        domainLabel: string;
        visualImage: string;
      }
    > = {
      "ware-hub-360": {
        code: "01",
        problemSolved:
          "Removes inventory blind spots between dock receiving, rack bin placement, and outbound carrier dispatch.",
        outcomeSummary: "Live dock-to-bin inventory visibility and wave dispatch.",
        detailHref: "/business/products#wms",
        workflowFlow: ["Receiving & ASN", "Bin Allocation", "Live Stock Map", "Dispatch Control"],
        domainLabel: "warehub360.kaizentrix.internal",
        visualImage: "/images/industries/retail-logistics.jpg",
      },
      "kaizen-care": {
        code: "02",
        problemSolved:
          "Unifies remote teleconsultations, doctor scheduling, and organized patient workflows inside one clinical platform.",
        outcomeSummary: "Coordinated doctor rosters, video visits, and patient continuity.",
        detailHref: "/business/products",
        workflowFlow: ["Slot Booking", "Doctor Roster", "Video Consult", "Follow-Up Care"],
        domainLabel: "kaizencare.kaizentrix.health",
        visualImage: "/images/industries/healthcare-energy.jpg",
      },
      "kaizen-defense": {
        code: "03",
        problemSolved:
          "Turns scattered multi-cloud alerts into prioritized posture checks, threat triage, and traceable remediation.",
        outcomeSummary: "Prioritized cloud misconfiguration triage with owner sign-off.",
        detailHref: "/business/products#kaizen-defense",
        workflowFlow: ["Cloud Posture", "Threat Triage", "Owner Routing", "Compliance Check"],
        domainLabel: "defense.kaizentrix.security",
        visualImage: "/images/competencies/cybersecurity-defense.jpg",
      },
      "ai-gateway": {
        code: "04",
        problemSolved:
          "Gives engineering teams one governed interface to connect, route, secure, and monitor enterprise AI models.",
        outcomeSummary: "Centralized LLM routing, prompt guardrails, and usage governance.",
        detailHref: "/business/products#ai-gateway",
        workflowFlow: ["Unified API", "Prompt Guardrails", "Model Routing", "Usage Telemetry"],
        domainLabel: "gateway.kaizentrix.ai",
        visualImage: "/images/competencies/data-ai-gateway.jpg",
      },
    };

    return {
      ...product,
      ...(metaMap[product.id] ?? {
        code: "00",
        problemSolved: product.description,
        outcomeSummary: product.subtitle,
        detailHref: "/business/products",
        workflowFlow: product.highlights,
        domainLabel: "platform.kaizentrixglobal.com",
        visualImage: "/images/competencies/software-product.jpg",
      }),
    };
  });

export const HOME2_PRODUCTS_DECK = {
  title: "Four Active Products. One Engineering Standard.",
  intro:
    "Select any platform to inspect its workflow or open the live interactive sandbox across warehouse automation, teleconsultation, cloud security, and enterprise AI.",
} as const;

export const HOME2_ABOUT = {
  title: "Headquartered in Bengaluru. Built With a Global Ecosystem.",
  summary:
    "Kaizentrix Global Solutions Private Limited (KGS) is an India-based software and product engineering company headquartered in Bengaluru. Backed by over 11 years of technology expertise and global industry partnerships, our teams deliver live customer engagements, enterprise platforms, and technical mentorship.",
  highlights: [
    {
      value: "11+ Years",
      label: "Technology expertise & global partnerships",
    },
    {
      value: "896+ Clients",
      label: "Served across our global partner ecosystem",
    },
    {
      value: "4 Group Entities",
      label: "KGS, StratNex, InfyStrat & GTV Power Pvt. Ltd.",
    },
    {
      value: "Bengaluru HQ",
      label: "Active at Bengaluru Tech Summit 2026 & TechTalk Friday",
    },
  ],
  groupCompanies: [
    {
      name: "Kaizentrix Global Solutions (KGS)",
      region: "Bengaluru, India",
      badge: "Product Hub",
      role: "Software Products, AI & Engineering",
      description:
        "Builds proprietary software platforms and delivers full-lifecycle product engineering, data, AI/ML, and industry-ready engineering pods.",
      isHub: true,
    },
    {
      name: "StratNex",
      region: "India",
      badge: "IT Services",
      role: "IT Services & Managed Solutions",
      description:
        "Delivers IT services, managed services, cloud infrastructure, security operations, and enterprise application development and support.",
      isHub: false,
    },
    {
      name: "InfyStrat",
      region: "South Africa",
      badge: "Global Delivery",
      role: "Digital & Technology Services",
      description:
        "Provides digital transformation, global delivery and consulting, and enterprise business & IT solutions across African and international markets.",
      isHub: false,
    },
    {
      name: "GTV Power Pvt. Ltd.",
      region: "India",
      badge: "Power Partner",
      role: "Power Infrastructure & Data Centres",
      description:
        "Extends group capabilities with over 11 years of experience delivering power infrastructure and data centre solutions across India.",
      isHub: false,
    },
  ],
  globalRegions: [
    {
      region: "Americas",
      markets: ["USA", "Canada"],
    },
    {
      region: "Europe",
      markets: ["United Kingdom", "European Union", "Greece"],
    },
    {
      region: "Middle East & Africa",
      markets: ["UAE", "Qatar", "Saudi Arabia", "Egypt", "Nigeria", "Kenya", "South Africa"],
    },
    {
      region: "Asia-Pacific",
      markets: ["India", "Singapore", "Japan", "Philippines", "Australia"],
    },
  ],
  clientLogos: [
    { name: "MTN", src: "/images/clients/mtn.svg" },
    { name: "Standard Bank", src: "/images/clients/standard-bank.svg" },
    { name: "Nedbank Group", src: "/images/clients/nedbank-group.svg" },
    { name: "Old Mutual", src: "/images/clients/old-mutual.svg" },
    { name: "STANLIB", src: "/images/clients/stanlib.svg" },
    { name: "Liberty", src: "/images/clients/liberty.svg" },
    { name: "Ooredoo", src: "/images/clients/ooredoo.svg" },
    { name: "Syngene", src: "/images/clients/syngene.svg" },
    { name: "AirtelTigo", src: "/images/clients/airteltigo.svg" },
    { name: "Media City Qatar", src: "/images/clients/media-city-qatar.svg" },
    { name: "Mind Stream", src: "/images/clients/mind-stream.svg" },
    { name: "Sequence Cyber", src: "/images/clients/sequence-cyber.svg" },
  ],
} as const;

export const HOME2_FINAL_CTA = {
  eyebrow: "NEXT STEP",
  title: ["Build with", "Kaizentrix."],
  sub: "Discuss software engineering, data & AI pipelines, cloud & cybersecurity modernization, or our proprietary product platforms with our Bengaluru team.",
  primaryCta: {
    label: "Book Consultation",
  },
  secondaryCta: {
    label: "Explore Our Products",
    href: "/business/products",
  },
} as const;
