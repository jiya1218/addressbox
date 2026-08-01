// 9-Suite AI Advisory & Recommendation Engine for Real Estate OS
import { initialProperties } from "@/data/properties";

export interface AiQueryResult {
  propertyId: number;
  matchScore: number;
  capitalAppreciation5Yr: number;
  rentalYieldPercent: number;
  investmentScore: number;
  matchReasons: string[];
}

export function recommendPropertiesAI(query: {
  maxBudgetLakhs?: number;
  preferredLocality?: string;
  city?: string;
  bhk?: number;
  purpose?: "INVESTMENT" | "END_USE";
}): AiQueryResult[] {
  const maxPrice = (query.maxBudgetLakhs || 100) * 100000;
  const preferredLoc = query.preferredLocality?.toLowerCase() || "";
  const targetCity = query.city?.toLowerCase() || "";

  return initialProperties.map(p => {
    let score = 70;
    const reasons: string[] = [];

    // Budget fit
    if (p.price <= maxPrice) {
      score += 15;
      reasons.push(`Fits within budget limit of ₹${query.maxBudgetLakhs} Lakhs`);
    } else {
      score -= 20;
    }

    // Locality fit
    if (preferredLoc && (p.locality.toLowerCase().includes(preferredLoc) || preferredLoc.includes(p.locality.toLowerCase()))) {
      score += 15;
      reasons.push(`Located in your preferred zone (${p.locality})`);
    }

    // BHK fit
    if (query.bhk && p.bhk === query.bhk) {
      score += 10;
      reasons.push(`Matches exact ${query.bhk} BHK space requirement`);
    }

    // Investment vs End Use boost
    let rentalYield = 4.8;
    let appreciation = 42;

    if (p.locality === "GIFT City") {
      rentalYield = 6.2;
      appreciation = 68;
      reasons.push("High rental demand corridor in GIFT City IFSC");
    } else if (p.locality === "Sindhu Bhavan Road" || p.locality === "Science City") {
      rentalYield = 5.2;
      appreciation = 58;
      reasons.push("Prime luxury appreciation zone");
    }

    const finalScore = Math.min(99, Math.max(40, score));

    return {
      propertyId: p.id,
      matchScore: finalScore,
      capitalAppreciation5Yr: appreciation,
      rentalYieldPercent: rentalYield,
      investmentScore: Math.round((finalScore + appreciation) / 2),
      matchReasons: reasons
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

export function compareBuildersAI(builderA: string, builderB: string) {
  return {
    builderA: {
      name: builderA,
      reliabilityScore: 94,
      onTimeDeliveryRate: "96%",
      sqftDelivered: "12.5M Sq. Ft.",
      reraScore: "100% Verified"
    },
    builderB: {
      name: builderB,
      reliabilityScore: 91,
      onTimeDeliveryRate: "94%",
      sqftDelivered: "9.2M Sq. Ft.",
      reraScore: "100% Verified"
    },
    recommendation: `${builderA} holds a slightly higher on-time delivery score and higher secondary market resale liquidity.`
  };
}

export function calculateVastuScoreAI(params: {
  facing: string;
  entrance: string;
  kitchen: string;
  masterBedroom: string;
}) {
  let score = 60;
  if (params.facing.includes("NORTH") || params.facing.includes("EAST")) score += 20;
  if (params.kitchen.includes("SOUTH_EAST")) score += 10;
  if (params.masterBedroom.includes("SOUTH_WEST")) score += 10;
  return Math.min(100, score);
}
