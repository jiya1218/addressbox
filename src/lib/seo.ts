export function generatePropertySchema(property: any) {
  return {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    "name": property.title || property.name,
    "description": property.description || `${property.title || property.name} located in ${property.locality}, ${property.city}`,
    "url": `https://estatenest.in/property/${property.id}`,
    "image": property.images || ["https://www.addressbox.com/uploads/large/d92c16f7-f6a2-4ed0-8739-76ee6d9eeb8f_large.jpg"],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": property.locality,
      "addressRegion": property.city,
      "addressCountry": "IN"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": property.price || property.priceString,
      "availability": "https://schema.org/InStock"
    }
  };
}

export function getRealEstateSchema(property: any) {
  return generatePropertySchema(property);
}

export function getVideoObjectSchema(video: any) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": video?.title || "Property Virtual Tour",
    "description": video?.description || "3D Virtual Tour Walkthrough",
    "thumbnailUrl": video?.thumbnailUrl || ["https://www.addressbox.com/uploads/large/3292428b-275d-46fb-b938-5805b55c5b9c_large.jpg"],
    "uploadDate": "2026-01-01"
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return generateBreadcrumbSchema(items);
}

export function generateFaqSchema(faqs: { q?: string; a?: string; question?: string; answer?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q || faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a || faq.answer
      }
    }))
  };
}

export function getFaqSchema(faqs: any[]) {
  return generateFaqSchema(faqs);
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "EstateNest Real Estate",
    "image": "https://estatenest.in/logo.png",
    "url": "https://estatenest.in",
    "telephone": "+91 98765 43210",
    "priceRange": "₹30 Lakhs - ₹10 Crores"
  };
}

export function getOrganizationSchema() {
  return generateLocalBusinessSchema();
}
