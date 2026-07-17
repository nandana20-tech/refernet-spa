# ReferNet - Alumni Referral Network

**Turn your college's alumni network into your career advantage.**

A modern, client-side rendered SPA (Single Page Application) that connects college students with alumni at their target companies for referrals. Built with React 19, Tailwind CSS, and TypeScript.

---

## 🎯 Product Overview

ReferNet solves a critical problem: **Referred candidates are 5x more likely to get hired than cold applicants, but most students don't know a single alumnus at their target company.**

### Key Features

- **Smart Matching Algorithm**: Transparent, rule-based scoring that ranks alumni by relevance (0-100%)
- **Resume Skill Extraction**: Upload resumes to auto-detect skills and improve match accuracy
- **Live Match Scoring**: See exactly why each alumni is a match with visible reasoning tags
- **Bulk Referral Requests**: Select multiple alumni and send one request to all
- **Request Tracking Dashboard**: Monitor referral status and success rates in real-time
- **Traction Dashboard**: Live-updating stats (alumni registered, requests sent, acceptance rate)
- **Dual Onboarding Flows**: Separate, optimized experiences for students and alumni

---

## 🏗️ Architecture

### Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS 4 + shadcn/ui components
- **State Management**: React Context API
- **Routing**: Wouter (lightweight client-side router)
- **Notifications**: Sonner (toast library)
- **Icons**: Lucide React

### Project Structure

```
client/
  ├── src/
  │   ├── pages/
  │   │   ├── Landing.tsx          # Home page with hero & traction
  │   │   ├── ProfileBuilder.tsx   # Dual-mode profile form
  │   │   ├── Matches.tsx          # Match results with scoring
  │   │   └── Dashboard.tsx        # Referral tracking
  │   ├── components/
  │   │   └── ui/                  # shadcn/ui components
  │   ├── contexts/
  │   │   └── ReferNetContext.tsx  # Global app state
  │   ├── lib/
  │   │   ├── types.ts             # TypeScript interfaces
  │   │   ├── matching.ts          # Matching algorithm
  │   │   └── utils.ts             # Helpers
  │   ├── App.tsx                  # Routes & layout
  │   ├── main.tsx                 # Entry point
  │   └── index.css                # Global styles & design tokens
  └── index.html                   # HTML template
```

### State Flow

```
ReferNetContext (Global State)
├── userType: 'student' | 'alumni' | null
├── studentProfile: StudentProfile | null
├── alumniProfile: AlumniProfile | null
├── matches: Match[] (computed from matching algorithm)
├── referralRequests: ReferralRequest[]
├── selectedAlumniIds: Set<string>
└── alumni: AlumniProfile[] (seed data)
```

---

## 🎨 Design Philosophy

**Modern Professional Minimalism with Warmth**

### Brand Identity

- **Primary Color**: #2563EB (Vibrant Blue) — Trust, professionalism
- **Accent Color**: #10B981 (Emerald Green) — Success, acceptance
- **Typography**: Poppins (display) + Inter (body)
- **Logo**: Stylized link/bridge icon symbolizing connection

### Design Principles

1. **Trust Through Clarity** — Transparent matching logic, visible reasoning
2. **Momentum Over Friction** — Progress bars, live feedback, quick wins
3. **Human Connection** — Warm, conversational tone despite minimalism
4. **Data-Driven Visuals** — Live stats prove the system works

### Key UI Patterns

- **Asymmetric Layouts**: Avoid centered grids; prefer flowing, natural layouts
- **Match Score Badges**: Circular progress rings (0-100%) with color coding
- **"Why Matched" Tags**: Transparent reasoning (e.g., "Same branch ✓", "Target company ✓")
- **Progress Tracking**: Live completion bars with milestone celebrations
- **Sticky Action Bars**: Persistent CTAs at bottom for key flows
- **Empty States**: Friendly, actionable messages instead of blank screens

---

## 🔄 Matching Algorithm

**Transparent, Rule-Based Scoring**

| Signal | Weight | Notes |
|--------|--------|-------|
| Target company match | +40 | Exact match between student's target & alumnus's current company |
| Branch match | +30 | Same academic branch increases rapport likelihood |
| Interest overlap | +10 per tag | Shared interests between student & alumnus expertise |
| Resume skill overlap | +5 per skill | Extracted resume skills matched against expertise |
| Availability bonus | +5-10 | Only alumni with `openToReferring = true` shown |

**Final score capped at 100. Zero-score alumni filtered out entirely.**

### Example

```
Student: Isha Patel
- Branch: Computer Science
- Target Company: Google
- Interests: Web Development, Machine Learning
- Resume Skills: Python, React, Data Analysis

Alumni: Priya Sharma
- Company: Google ✓ (+40)
- Branch: Computer Science ✓ (+30)
- Expertise: Web Development ✓ (+10), Machine Learning ✓ (+10)
- Skills: Python ✓ (+5)
- Open to Referring ✓ (+10)

Total Score: 105 → Capped at 100%
```

---

## 📱 User Flows

### Student Flow

1. **Landing** → Click "I'm a Student"
2. **Profile Builder** → Fill name, branch, target company, role, interests
3. **Resume Upload** (optional) → Auto-extract skills for better matches
4. **View Matches** → See ranked alumni with score & reasoning
5. **Select & Request** → Multi-select alumni, send bulk referral request
6. **Dashboard** → Track request status, see acceptance rate

### Alumni Flow

1. **Landing** → Click "I'm an Alumnus"
2. **Profile Builder** → Fill name, company, role, branch, expertise areas
3. **Toggle Availability** → Enable "Open to Referring"
4. **Become Discoverable** → Profile immediately visible to matching students

---

## 🎯 Seed Data

**20 Pre-Seeded Alumni** across top companies:

- **Google**: Priya Sharma (SWE), Ritu Bansal (UX Designer), Sanya Chopra (ML Engineer)
- **Microsoft**: Arjun Patel (PM), Zara Khan (Security Engineer)
- **Amazon**: Neha Gupta (Data Scientist), Nikhil Joshi (Solutions Architect)
- **Meta**: Anjali Verma (Frontend Engineer)
- **Stripe**: Aditya Kumar (SWE)
- **Goldman Sachs**: Vikram Reddy (Analyst)
- **McKinsey**: Divya Nair (Associate)
- **Flipkart**: Karan Malhotra (Senior SWE)
- **Swiggy**: Sneha Desai (PM)
- **Atlassian**: Pooja Iyer (DevOps Engineer)
- **Apple**: Sameer Kapoor (Hardware Engineer)
- **Figma**: Meera Sinha (Design Engineer)
- **Morgan Stanley**: Aryan Saxena (Quant Analyst)
- **Zomato**: Harsh Patel (Backend Engineer)
- **Notion**: Rajeev Nambiar (Full Stack Engineer)

---

## 🚀 Live Demo Moments

### Moment 1: Transparent Matching
- Student fills profile → Instantly see ranked matches
- Each card shows **exact scoring breakdown** (e.g., "Same branch ✓", "Target company ✓", "3 shared skills ✓")
- Judges see the algorithm is **not a black box**

### Moment 2: Resume Skill Extraction
- Student uploads resume → Skills auto-extracted
- Match scores **recalculate in real-time**
- Demonstrates **live, dynamic system** (not static mock data)

### Moment 3: Bulk Referral Request
- Student multi-selects 3 alumni → Sends one request
- Sticky action bar shows **running count**
- Request appears on **dashboard with timestamp**

### Moment 4: Status Simulation
- Click "Simulate Acceptance" on dashboard
- Request status changes **Pending → Accepted**
- Success rate updates **live**
- Proves **full loop works end-to-end**

---

## 📊 Traction Dashboard (MVP)

**Live-updating counters** showing platform momentum:

- **20** Alumni Registered
- **23** Requests Sent (this month)
- **8** Referrals Accepted
- **65%** Success Rate (referral to interview)

These numbers are **seeded for demo but computed from actual app state**, so they update as users interact.

---

## 🎬 Pitch Narrative

### Opening
> "Referred candidates are far more likely to get hired than cold applicants — but most students don't know a single alumnus at their target company. That gap is what ReferNet closes."

### Demo Flow
1. Open as a student, fill profile (branch, target company, interests)
2. Upload a resume → See skills auto-extracted
3. Show ranked match list appear live with visible "why matched" reasoning
4. Select 2-3 alumni and send one bulk referral request
5. Switch to dashboard, show request logged with status
6. Click "Simulate Acceptance" → Status changes, success rate updates

### Closing
> "Today this works for one college. Tomorrow, it's the referral layer for every college's alumni network — every student, one match away from their dream company."

---

## 💼 Business Model (Not Built, But Mentioned in Pitch)

### B2B Angle
- **Sell to colleges/placement cells**: ₹X/month per institution
- Colleges get **admin dashboard** with aggregate stats (requests sent, acceptance rate, top companies)

### Freemium Angle
- **Free for students**: Build profile, find matches, send requests
- **Premium for colleges**: Analytics dashboard, alumni management, reporting

### Future Monetization
- **Alumni subscription**: Premium features (e.g., "featured" profile visibility)
- **Employer partnerships**: Companies pay to be featured or get early access to referrals

---

## 🔐 Data Privacy (Design Principle)

- Resumes and profile data treated as **sensitive**
- Only shared with alumni a student **explicitly selects**
- No data leakage or unnecessary exposure

---

## 📝 Notes for Judges

### What Makes This Stand Out

1. **Transparent Matching**: Not a black-box ML model; judges can see exactly why each match is recommended
2. **Live Skill Extraction**: Resume upload actually changes match scores in real-time
3. **Full Loop Demo**: Referral request → Status tracking → Acceptance simulation proves the system works end-to-end
4. **Polished UX**: Professional design, smooth interactions, celebratory moments (progress bars, success toasts)
5. **Scalable Architecture**: Matching logic isolated, alumni data structured for easy DB swap, tag system extensible

### Talking Points

- **Problem**: 70% of students don't know an alumnus at their target company; referrals are 5x more effective
- **Solution**: Instant, transparent matching between students and alumni
- **Traction**: 20 alumni seeded, 23 requests sent, 65% success rate (demo data, but computed live)
- **Scale**: "Today one college, tomorrow every college's alumni network"
- **Defensibility**: Proprietary matching algorithm, network effects (more alumni = better matches), brand trust

---

## 🛠️ Development Notes

### Running Locally

```bash
cd /home/ubuntu/refernet-spa
pnpm dev
# Open http://localhost:3000
```

### Building for Production

```bash
pnpm build
pnpm start
```

### Key Files to Understand

- **`client/src/lib/matching.ts`**: Core matching algorithm (modify weights here)
- **`client/src/contexts/ReferNetContext.tsx`**: Global state & data flow
- **`client/src/pages/Landing.tsx`**: Hero & traction dashboard
- **`client/src/pages/Matches.tsx`**: Match results with scoring UI
- **`client/src/pages/Dashboard.tsx`**: Request tracking & status simulation

### Extending the Platform

1. **Add new companies**: Update `COMPANIES` array in `client/src/lib/types.ts`
2. **Add new interests/skills**: Update `INTERESTS` array
3. **Tune matching weights**: Modify scoring in `client/src/lib/matching.ts`
4. **Add new alumni**: Extend `generateSeedAlumni()` in `client/src/lib/matching.ts`
5. **Connect to backend**: Replace `generateSeedAlumni()` with API call; swap Context state for database queries

---

## 🎓 Learning Outcomes

This project demonstrates:

- **React Patterns**: Context API for state, custom hooks, component composition
- **Algorithm Design**: Transparent, explainable scoring system
- **UX Best Practices**: Progress tracking, empty states, live feedback, celebratory moments
- **Design Systems**: Consistent typography, color palette, spacing, motion
- **Scalability**: Modular matching logic, extensible data structures, clean separation of concerns

---

## 📞 Support & Feedback

For questions or suggestions, reach out to the ReferNet team. We're building the future of college referrals!

---

**ReferNet v1.0** — Built for the Hackathon  
*"Turning alumni networks into career advantages."*
