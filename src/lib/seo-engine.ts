import { brand } from "@/lib/brand";

export function generatePropertySchema(property: any) {
  return {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    "@id": `${brand.domain}/property/${property.id}`,
    "name": property.name,
    "description": property.description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": property.address,
      "addressLocality": property.locality,
      "addressRegion": "Gujarat",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": property.mapCoords?.lat || 23.0303,
      "longitude": property.mapCoords?.lng || 72.5659
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": property.price,
      "priceValidUntil": "2027-12-31",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "RealEstateAgent",
        "name": property.developer || `${brand.name} verified partner`
      }
    },
    "numberOfRooms": property.bhk || 3,
    "floorSize": {
      "@type": "QuantitativeValue",
      "value": property.area,
      "unitCode": "FTK"
    }
  };
}

export function generateRealEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${brand.domain}/#realestateagent`,
    "name": brand.name,
    "url": brand.domain,
    "telephone": brand.supportPhone,
    "email": brand.supportEmail,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "7th Floor, 703, Shikhar Complex, Mithakhali Cir, Navrangpura",
      "addressLocality": "Ahmedabad",
      "addressRegion": "Gujarat",
      "postalCode": "380009",
      "addressCountry": "IN"
    },
    "areaServed": ["Ahmedabad", "Gandhinagar", "GIFT City", "Gujarat"]
  };
}

export function generateLocalitySchema(locality: string, city: string, count: number) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${brand.domain}/properties-in-${locality.toLowerCase().replace(/\s+/g, '-')}`,
    "name": `Properties for Sale and Rent in ${locality}, ${city}`,
    "description": `Browse ${count}+ RERA-verified residential flats, commercial offices, villas, and plots in ${locality}, ${city} with zero brokerage.`,
    "isPartOf": {
      "@type": "WebSite",
      "name": brand.name,
      "url": brand.domain
    }
  };
}

export function generateFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };
}

export function generateBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((it, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": it.name,
      "item": it.item
    }))
  };
}
