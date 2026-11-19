# Kaizentrix Global Solutions (KGS) — Complete Digital Platform

> **Continuous Innovation, Global Impact**  
> *Motto: LEARN. BUILD. INNOVATE. DEPLOY.*

This repository contains the complete custom-coded digital platform for **Kaizentrix Global Solutions Pvt. Ltd. (KGS)**, combining:
1. **Public Corporate Website**: 7 comprehensive pages presenting KGS's 11+ year group technology legacy, core triad (`People | Technology | Products`), proprietary products, learning academy, and partner networks.
2. **Story-Driven Student Portal (`/student`)**: Inspired by *Code of Sagar* and *Dhee Coding Lab*, featuring the animated KGS companion **"Kaizen"**, 6-stage career progression pathway, active project sprints, opportunity board, profile management, and live application tracker.
3. **Enterprise Business Portal (`/business`)**: Structured, enterprise-grade suite for managing deployed technical squads, submitting custom staffing requisitions, and tracking proprietary software proposals (WMS, Kaizen Defense, AI Gateway).
4. **Signature Animated Preloader & Portal Selection Experience**: Recreating the iconic dual-door glass wall reference (Left: Orange Talent Door &bull; Right: Electric Blue Business Door) with GSAP/CSS animations, interactive mascot guidance, and instant skip options.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: Next.js 14+ (App Router, Server & Client Components)
- **Language**: TypeScript (Strict typing across all models and data structures)
- **Styling**: Tailwind CSS with custom KGS Brand Design Tokens
- **Icons**: Lucide React
- **Animations**: GSAP & CSS Hardware-Accelerated Keyframes
- **State & Storage**: Client-side resilient storage boundary (`localStorage` backed by fallback defaults)

---

## 📂 Sitemap & Routes

### 1. Corporate Experience
- `/` — Homepage (Dhee Coding Lab-inspired hero, KGS Triad, active products, CWDP/CSAP highlights, +896 verified clients, 13 global presence hubs)
- `/about` — Group history (11+ years), InfyStrat & StratNex alliance, 10 Operating Principles, leadership & culture
- `/services` — Core competencies (Software, AI/ML, Data Engineering), extended capabilities (Cloud, Cyber, IT Infra), detailed specs for WMS, Kaizen Defense, Cloud Posture Assessment, AI Gateway
- `/learning` — Corporate Workforce Development Program (CWDP - 6 Months) & Corporate Skill Accelerator Program (CSAP - 1 Month)
- `/talent` — Contract Employment, Contract-to-Hire, Permanent Hiring & Referrals, 30+ partner networks
- `/industries` — 7 core industry verticals (BFSI, Telecom, Retail, Logistics, Manufacturing, Energy, Government)
- `/contact` — Verified Bengaluru headquarters details (+91 9187980031, 080-23143355, enquiry@kaizentrixglobal.com) with validated interactive message transmission

### 2. Student & Talent Campus (`/student`)
- `/student` — Gateway landing with mascot welcome
- `/student/login` — Sign-in interface with **1-Click Demo Login**
- `/student/dashboard` — Story-driven dashboard with Kaizen mascot guide, 6-stage lifecycle stepper, active sprint tracker, placement opportunity board, and application status
- `/student/profile` — Editable academic & engineering profile (skills, degree, GitHub/LinkedIn URLs, bio)
- `/student/programmes` — Detailed CWDP & CSAP curriculum explorer with cohort application triggers
- `/student/applications` — Real-time application tracker with filters and working **"Submit New Application"** form

### 3. Enterprise Business Suite (`/business`)
- `/business` — Gateway landing for enterprise clients
- `/business/login` — Corporate sign-in with **1-Click Demo Login**
- `/business/dashboard` — Executive dashboard displaying deployed contractors, SLA metrics, open requisitions, and engagement statuses
- `/business/profile` — Editable organisation profile (company size, billing entity, engagement framework)
- `/business/services` — Enterprise solutions catalog and RFP builder
- `/business/requests` — Requisition status tracker with working **"Submit SOW Requisition"** form

---

## 🚀 Local Development

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd kgs
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run production build verification**:
   ```bash
   npm run build
   npm run start
   ```

---

## 🌐 Vercel Deployment & Domain Connection Guide

### A. Deploy to Vercel (Free Tier)
1. Push this repository to GitHub on the `main` branch.
2. Sign in to [Vercel](https://vercel.com) and click **"Add New" &rarr; "Project"**.
3. Import this repository.
4. Framework preset will automatically detect **Next.js**. Leave default build settings (`npm run build`).
5. Click **Deploy**. Vercel will build and assign a production URL (e.g. `kaizentrix.vercel.app`).

### B. Connecting Existing Domain (`kaizentrixglobal.com`)
In the Vercel Project Dashboard, navigate to **Settings &rarr; Domains** and add:
- `kaizentrixglobal.com`
- `www.kaizentrixglobal.com`

Apply the following DNS records in the client's domain registrar (GoDaddy / Namecheap / Google Domains):

| Type | Name / Host | Value / Target | TTL |
| :--- | :--- | :--- | :--- |
| **A Record** | `@` | `76.76.21.21` | Automatic / 3600 |
| **CNAME** | `www` | `cname.vercel-dns.com.` | Automatic / 3600 |

SSL certificates (HTTPS) are provisioned automatically by Vercel Let's Encrypt within 5–15 minutes of DNS propagation.

---

## 🏢 Corporate Contact Information

**Kaizentrix Global Solutions Pvt. Ltd.**  
100, DC Complex, 80 Feet Rd, Nagarbhavi 1st Stage, Chandra Layout, Vijayanagar, Bengaluru, 560040  
- **Phone**: +91 9187980031  
- **Landline**: 080-23143355  
- **Email**: enquiry@kaizentrixglobal.com  
- **Website**: www.kaizentrixglobal.com  
- **Instagram**: @KAIZENTRIX_GLOBAL_SOLUTIONS  
- **LinkedIn**: Kaizentrix Global Solutions
