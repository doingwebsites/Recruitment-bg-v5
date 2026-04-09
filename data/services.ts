import { 
  Users, 
  Briefcase, 
  Globe, 
  Search, 
  Heart, 
  Award,
  type LucideIcon 
} from "lucide-react"

export interface Service {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: "permanent-hiring",
    title: "Permanent Hiring",
    description: "Find and retain top-tier developers, engineers, and tech leads for long-term positions that drive your business forward.",
    icon: Users,
  },
  {
    id: "employer-branding",
    title: "Employer Branding Strategy",
    description: "Build a compelling employer brand that attracts the best tech talent and positions you as an industry leader.",
    icon: Award,
  },
  {
    id: "project-hiring",
    title: "Project-Based Hiring",
    description: "Scale your team quickly with skilled contractors for specific projects, sprints, or time-sensitive deliverables.",
    icon: Briefcase,
  },
  {
    id: "remote-talent",
    title: "Remote Talent Acquisition",
    description: "Access a global pool of remote developers and engineers without geographical limitations.",
    icon: Globe,
  },
  {
    id: "executive-search",
    title: "Executive Search",
    description: "Identify and secure C-level technology leaders, CTOs, and senior engineering directors for your organization.",
    icon: Search,
  },
  {
    id: "career-support",
    title: "Career Support for Candidates",
    description: "Personalized guidance, interview preparation, and career coaching to help you land your dream tech role.",
    icon: Heart,
  },
]

export const companyContent = {
  title: "For Companies",
  subtitle: "Streamlined Hiring Solutions",
  description: "We understand the challenge of finding exceptional tech talent in a competitive market. Our approach combines deep industry knowledge with a genuine understanding of your company culture to deliver candidates who don't just have the skills—they fit.",
  features: [
    "Access to pre-vetted senior developers and engineers",
    "Reduced time-to-hire with our streamlined process",
    "Cultural fit assessment for long-term retention",
    "Flexible engagement models to suit your needs",
    "Market insights and salary benchmarking",
  ],
}

export const candidateContent = {
  title: "For Candidates",
  subtitle: "Your Next Career Move",
  description: "We're not just recruiters—we're career partners. We take the time to understand your goals, skills, and aspirations to connect you with opportunities that genuinely align with where you want to go.",
  features: [
    "Access to exclusive positions not publicly advertised",
    "Personalized career guidance and interview prep",
    "Transparent communication throughout the process",
    "Salary negotiation support and market insights",
    "Long-term relationship beyond the placement",
  ],
}

export const trustMetrics = [
  {
    value: "10+",
    label: "Years Experience",
    description: "Decade of expertise in IT recruitment",
  },
  {
    value: "500+",
    label: "Successful Placements",
    description: "Candidates placed in top tech companies",
  },
  {
    value: "95%",
    label: "Retention Rate",
    description: "Long-term placement success",
  },
  {
    value: "50+",
    label: "Partner Companies",
    description: "Trusted by leading tech firms",
  },
]

export const openRoles = [
  {
    title: "Senior Full-Stack Developer",
    company: "Fintech Startup",
    location: "Sofia / Remote",
    type: "Full-time",
  },
  {
    title: "DevOps Engineer",
    company: "Enterprise Tech",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "React Native Developer",
    company: "Mobile-First Company",
    location: "Sofia",
    type: "Contract",
  },
]
