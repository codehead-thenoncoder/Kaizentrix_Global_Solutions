export interface StudentProfile {
  name: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  graduationYear: string;
  enrolledProgram: string;
  track: string;
  currentStage: number; // 1-6
  skills: string[];
  githubUrl: string;
  linkedinUrl: string;
  bio: string;
  avatarId: string;
  xpPoints: number;
}

export interface StudentApplication {
  id: string;
  title: string;
  companyOrTrack: string;
  roleType: string;
  appliedDate: string;
  status: "Pending" | "Under Review" | "Interview Scheduled" | "Selected" | "Completed";
  progressPct: number;
  notes: string;
}

export interface BusinessProfile {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  industry: string;
  headquarters: string;
  companySize: string;
  engagementType: string;
  activeContractorsCount: number;
}

export interface BusinessRequest {
  id: string;
  requestType: "Staffing Requisition" | "Product Development RFP" | "Cloud Assessment" | "Corporate L&D";
  title: string;
  headcountOrScope: string;
  primaryTechStack: string;
  timeline: string;
  submittedDate: string;
  status: "Submitted" | "Under Review" | "Shortlisting" | "Proposal Ready" | "Approved";
  budgetRange: string;
  details: string;
}

const DEFAULT_STUDENT: StudentProfile = {
  name: "Arjun Sharma",
  email: "arjun.sharma@student.kaizentrix.com",
  phone: "+91 98765 43210",
  college: "BMS College of Engineering, Bengaluru",
  degree: "B.E. Computer Science & Engineering",
  graduationYear: "2025",
  enrolledProgram: "CWDP (Corporate Workforce Development Program)",
  track: "Python Full-Stack & Generative AI",
  currentStage: 3, // Project Work & Real Exposure
  skills: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Docker", "Git"],
  githubUrl: "https://github.com/arjun-sharma-dev",
  linkedinUrl: "https://linkedin.com/in/arjunsharma-dev",
  bio: "Aspiring full-stack engineer passionate about scalable microservices, clean code, and Generative AI workflows.",
  avatarId: "kaizen-cadet",
  xpPoints: 1450,
};

const DEFAULT_APPLICATIONS: StudentApplication[] = [
  {
    id: "APP-KGS-8401",
    title: "CWDP Live Customer Project Internship",
    companyOrTrack: "KGS Engineering Labs (Fintech Track)",
    roleType: "Full-Stack Python Intern",
    appliedDate: "12 Oct 2026",
    status: "Under Review",
    progressPct: 65,
    notes: "Sprint 2 code review passed. System design evaluation scheduled next week.",
  },
  {
    id: "APP-KGS-7922",
    title: "Contract-to-Hire Placement Pool",
    companyOrTrack: "TCS Enterprise Digital Client Desk",
    roleType: "Junior Software Engineer",
    appliedDate: "05 Nov 2026",
    status: "Interview Scheduled",
    progressPct: 80,
    notes: "Round 1 Technical Screening cleared with score 94%. Client technical panel on Friday.",
  },
  {
    id: "APP-KGS-6109",
    title: "AI Gateway Feature Contributor",
    companyOrTrack: "KGS In-House Product Lab",
    roleType: "AI/ML Associate",
    appliedDate: "28 Sep 2026",
    status: "Selected",
    progressPct: 100,
    notes: "Selected for Q4 sprint cycle on prompt router optimization.",
  },
];

const DEFAULT_BUSINESS: BusinessProfile = {
  companyName: "Nexus Digital Systems",
  contactName: "Priya Venkatesh",
  email: "p.venkatesh@nexusdigital.io",
  phone: "+91 98450 11223",
  industry: "Banking & Financial Services (BFSI)",
  headquarters: "Bengaluru, India",
  companySize: "250-500 employees",
  engagementType: "Hybrid (Contract Staffing + Cloud Governance)",
  activeContractorsCount: 8,
};

const DEFAULT_REQUESTS: BusinessRequest[] = [
  {
    id: "REQ-BIZ-2041",
    requestType: "Staffing Requisition",
    title: "Full-Stack Python & React Developers (3 Headcount)",
    headcountOrScope: "3 Engineers (Mid-Senior level)",
    primaryTechStack: "Python, FastAPI, Next.js, AWS ECS",
    timeline: "Immediate (Within 2 weeks)",
    submittedDate: "14 Nov 2026",
    status: "Shortlisting",
    budgetRange: "₹95,000 - ₹1,40,000 / month per engineer",
    details: "Need dedicated talent for core transaction gateway rewrite with high availability SLA.",
  },
  {
    id: "REQ-BIZ-1890",
    requestType: "Cloud Assessment",
    title: "Multi-Cloud Security & CIS Compliance Audit",
    headcountOrScope: "Full Infrastructure Posture Review",
    primaryTechStack: "AWS & Google Cloud (Multi-tenant)",
    timeline: "1 Month Engagement",
    submittedDate: "02 Nov 2026",
    status: "Proposal Ready",
    budgetRange: "₹4,50,000 Fixed SOW",
    details: "Automated scan and remediation playbook using Kaizen Defense architecture.",
  },
  {
    id: "REQ-BIZ-1604",
    requestType: "Corporate L&D",
    title: "Custom CSAP Cohort for 20 Graduate Engineers",
    headcountOrScope: "20 Fresh Hires",
    primaryTechStack: "Agile, DevOps, Secure Coding, Clean Architecture",
    timeline: "January 2027 Cohort",
    submittedDate: "18 Oct 2026",
    status: "Approved",
    budgetRange: "Enterprise Training Contract",
    details: "Intensive 4-week accelerator program to transition graduates to project readiness.",
  },
];

// Helper safe storage utilities
export const getStudentProfile = (): StudentProfile => {
  if (typeof window === "undefined") return DEFAULT_STUDENT;
  try {
    const saved = localStorage.getItem("kgs_student_profile");
    return saved ? JSON.parse(saved) : DEFAULT_STUDENT;
  } catch {
    return DEFAULT_STUDENT;
  }
};

export const saveStudentProfile = (profile: StudentProfile): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("kgs_student_profile", JSON.stringify(profile));
  } catch (e) {
    console.error("Failed to save student profile", e);
  }
};

export const getStudentApplications = (): StudentApplication[] => {
  if (typeof window === "undefined") return DEFAULT_APPLICATIONS;
  try {
    const saved = localStorage.getItem("kgs_student_apps");
    return saved ? JSON.parse(saved) : DEFAULT_APPLICATIONS;
  } catch {
    return DEFAULT_APPLICATIONS;
  }
};

export const addStudentApplication = (app: Omit<StudentApplication, "id" | "appliedDate" | "status" | "progressPct">): StudentApplication => {
  const current = getStudentApplications();
  const newApp: StudentApplication = {
    ...app,
    id: `APP-KGS-${Math.floor(1000 + Math.random() * 9000)}`,
    appliedDate: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    status: "Pending",
    progressPct: 20,
  };
  const updated = [newApp, ...current];
  if (typeof window !== "undefined") {
    localStorage.setItem("kgs_student_apps", JSON.stringify(updated));
  }
  return newApp;
};

export const getBusinessProfile = (): BusinessProfile => {
  if (typeof window === "undefined") return DEFAULT_BUSINESS;
  try {
    const saved = localStorage.getItem("kgs_biz_profile");
    return saved ? JSON.parse(saved) : DEFAULT_BUSINESS;
  } catch {
    return DEFAULT_BUSINESS;
  }
};

export const saveBusinessProfile = (profile: BusinessProfile): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("kgs_biz_profile", JSON.stringify(profile));
  } catch (e) {
    console.error("Failed to save business profile", e);
  }
};

export const getBusinessRequests = (): BusinessRequest[] => {
  if (typeof window === "undefined") return DEFAULT_REQUESTS;
  try {
    const saved = localStorage.getItem("kgs_biz_requests");
    return saved ? JSON.parse(saved) : DEFAULT_REQUESTS;
  } catch {
    return DEFAULT_REQUESTS;
  }
};

export const addBusinessRequest = (req: Omit<BusinessRequest, "id" | "submittedDate" | "status">): BusinessRequest => {
  const current = getBusinessRequests();
  const newReq: BusinessRequest = {
    ...req,
    id: `REQ-BIZ-${Math.floor(1000 + Math.random() * 9000)}`,
    submittedDate: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    status: "Submitted",
  };
  const updated = [newReq, ...current];
  if (typeof window !== "undefined") {
    localStorage.setItem("kgs_biz_requests", JSON.stringify(updated));
  }
  return newReq;
};
