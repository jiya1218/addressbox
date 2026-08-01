export interface CityData {
  id: string;
  name: string;
  tagline: string;
  propertyCount: number;
  avgPriceSqft: string;
  image: string;
  isPopular?: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: "Policy" | "Market Analysis" | "GIFT City" | "Infrastructure";
  date: string;
  readTime: string;
  image: string;
  author: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  role: string;
  rating: number;
  quote: string;
  avatar: string;
  propertyName: string;
  savedAmount: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  stat: string;
}

export const CITIES_DATA: CityData[] = [
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    tagline: "Commercial & Residential Hub of Gujarat",
    propertyCount: 28400,
    avgPriceSqft: "₹ 4,850 / sq.ft",
    image: "https://www.addressbox.com/uploads/large/ad567bc5-6d2f-4717-8691-99b7c3941fca_large.jpg",
    isPopular: true
  },
  {
    id: "gandhinagar",
    name: "Gandhinagar",
    tagline: "Green Capital & Tech Corridor (GIFT City)",
    propertyCount: 8200,
    avgPriceSqft: "₹ 5,200 / sq.ft",
    image: "https://www.addressbox.com/uploads/large/312f7417-11c7-45b9-a7e1-13652ae3a0e6_large.jpg",
    isPopular: true
  },
  {
    id: "surat",
    name: "Surat",
    tagline: "Diamond & Textile Growth Axis",
    propertyCount: 6500,
    avgPriceSqft: "₹ 4,100 / sq.ft",
    image: "https://www.addressbox.com/uploads/large/aa89debc-506c-48ad-a18e-8d8ca1adf797_large.jpg",
    isPopular: true
  },
  {
    id: "vadodara",
    name: "Vadodara",
    tagline: "Cultural Capital & Industrial Belt",
    propertyCount: 4900,
    avgPriceSqft: "₹ 3,600 / sq.ft",
    image: "https://www.addressbox.com/uploads/large/e3ab85ca-55e1-4431-828b-6c88153f7ed5_large.jpg",
    isPopular: true
  },
  {
    id: "rajkot",
    name: "Rajkot",
    tagline: "SME & Engineering Industrial Corridor",
    propertyCount: 3100,
    avgPriceSqft: "₹ 3,200 / sq.ft",
    image: "https://www.addressbox.com/uploads/large/9cab819c-f1aa-4ac7-b122-cfcece18d013_large.jpg"
  },
  {
    id: "bhavnagar",
    name: "Bhavnagar",
    tagline: "Maritime & Port Logistics Growth Zone",
    propertyCount: 1800,
    avgPriceSqft: "₹ 2,900 / sq.ft",
    image: "https://www.addressbox.com/uploads/large/39dd7086-1618-4cd1-bace-cc670c0c8c92_large.jpg"
  },
  {
    id: "mehsana",
    name: "Mehsana",
    tagline: "North Gujarat Commercial Node",
    propertyCount: 1200,
    avgPriceSqft: "₹ 2,750 / sq.ft",
    image: "https://www.addressbox.com/uploads/large/b74ecc13-a2b1-421d-b932-eee952d1e826_large.jpg"
  },
  {
    id: "anand",
    name: "Anand",
    tagline: "Educational & Agricultural Powerhouse",
    propertyCount: 1500,
    avgPriceSqft: "₹ 3,100 / sq.ft",
    image: "https://www.addressbox.com/uploads/large/ebac0848-bdb8-41a2-8616-730f765b8cc9_large.jpg"
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "gift-city-tax-exemptions-2026",
    title: "GIFT City Special Economic Zone Announces New Tax Exemptions for Global Fintech & Real Estate Funds",
    excerpt: "The Ministry of Finance has introduced fresh tax holidays and streamlined single-window clearances for commercial office investments in GIFT City Gandhinagar.",
    category: "GIFT City",
    date: "July 22, 2026",
    readTime: "4 min read",
    image: "https://www.addressbox.com/uploads/large/b73e613d-bec8-4ce1-80fa-b444dc680665_large.jpg",
    author: "EstateNest Market Desk"
  },
  {
    id: "ahmedabad-metro-phase-2-impact",
    title: "Ahmedabad Metro Phase 2 Operational: Property Values Surge 18% in Sargasan, Kudasan & PDPU Road",
    excerpt: "With direct connectivity between Motera and Gandhinagar Sector 1, residential property prices along the metro alignment have witnessed unprecedented capital appreciation.",
    category: "Infrastructure",
    date: "July 18, 2026",
    readTime: "5 min read",
    image: "https://www.addressbox.com/uploads/large/710756ce-8b6f-440d-bb8b-9cdef2e96ca1_large.jpg",
    author: "Rajesh Varma, Senior Analyst"
  },
  {
    id: "rbi-repo-rate-home-loans-2026",
    title: "RBI Keeps Repo Rate Unchanged at 6.5%: Home Loan Interest Rates Remain Highly Competitive",
    excerpt: "Leading lenders including SBI, HDFC, and ICICI Bank continue to offer attractive home loan rates starting at 8.35% for zero-brokerage homebuyers.",
    category: "Policy",
    date: "July 14, 2026",
    readTime: "3 min read",
    image: "https://www.addressbox.com/uploads/large/f9197c3c-ed59-46fe-8046-1826691d78d5_large.jpg",
    author: "Priya Desai, Financial Writer"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "rahul-patel",
    name: "Rahul Patel",
    location: "Bopal, Ahmedabad",
    role: "IT Director & Homebuyer",
    rating: 5,
    quote: "EstateNest made finding our 4 BHK dream apartment completely hassle-free. Zero brokerage saved us over ₹2.4 Lakhs in agent fees, and their Personal Relationship Manager guided us through RERA verification seamlessly!",
    avatar: "https://www.addressbox.com/uploads/large/fb02fd57-e2b7-4571-bd0e-b4a9bbe157d8_large.jpg",
    propertyName: "Shivalik Edge",
    savedAmount: "Saved ₹ 2,40,000 Brokerage"
  },
  {
    id: "ananya-sharma",
    name: "Ananya Sharma",
    location: "GIFT City, Gandhinagar",
    role: "Fintech Executive",
    rating: 5,
    quote: "The AI Match score on EstateNest was spot on! It recommended a high-yield commercial space in GIFT City that perfectly aligned with our ROI goals. Highly recommended for NRI investors.",
    avatar: "https://www.addressbox.com/uploads/large/248a076b-9779-42b5-bac3-e9aa3ae47aa3_large.jpg",
    propertyName: "GIFT City Commercial Tower",
    savedAmount: "Saved ₹ 3,10,000 Brokerage"
  },
  {
    id: "vikram-shah",
    name: "Vikram Shah",
    location: "Sindhu Bhavan Road, Ahmedabad",
    role: "Business Owner",
    rating: 5,
    quote: "Rama AI Vastu calculator gave us instant confidence before signing the deal. The floor plan alignment, structural scores, and direct builder coordination were top tier.",
    avatar: "https://www.addressbox.com/uploads/large/39d1d395-41a8-4cb0-957c-dda9c5fd7d98_large.jpg",
    propertyName: "Sierra Satellite",
    savedAmount: "Saved ₹ 4,50,000 Brokerage"
  }
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "2022",
    title: "Platform Foundation",
    description: "Launched EstateNest in Ahmedabad with a strict Zero Brokerage pledge and verified direct builder listings.",
    stat: "1,200+ Initial Listings"
  },
  {
    year: "2023",
    title: "RERA Integration & Growth",
    description: "Expanded across Gandhinagar and GIFT City tech corridors with 100% GUJRERA title checks.",
    stat: "8,500+ Verified Properties"
  },
  {
    year: "2024",
    title: "Rama AI Engine Launch",
    description: "Pioneered AI Property Advisor, AI Vastu Harmony Scoring, and intelligent Voice Search.",
    stat: "98% Buyer Satisfaction"
  },
  {
    year: "2025",
    title: "Enterprise CRM OS",
    description: "Deployed end-to-end Builder Inventory & Lead Management OS for top 120+ Gujarat developers.",
    stat: "120+ Developer Partners"
  },
  {
    year: "2026",
    title: "Statewide Expansion",
    description: "Scaling proptech dominance across Ahmedabad, Gandhinagar, Surat, Vadodara, and Rajkot.",
    stat: "40,000+ Active Listings"
  }
];
