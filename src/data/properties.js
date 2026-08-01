import datasetProperties from "./properties_dataset.json";
import { getRealPropertyImages } from "./realPropertyImages";

export const initialProperties = datasetProperties.slice(0, 12);

export const generateSlug = (name, locality, city, existingSlugs = []) => {
  const base = `${name}-${locality || "gota"}-${city || "ahmedabad"}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!existingSlugs.includes(base)) {
    return base;
  }

  let counter = 2;
  while (existingSlugs.includes(`${base}-${counter}`)) {
    counter++;
  }
  return `${base}-${counter}`;
};

export const getAllProperties = () => {
  let list = datasetProperties;
  if (typeof window !== "undefined") {
    try {
      const customProps = localStorage.getItem("posted_properties");
      if (customProps) {
        const parsed = JSON.parse(customProps);
        if (Array.isArray(parsed) && parsed.length > 0) {
          list = [...parsed, ...list];
        }
      }
    } catch (e) {
      // keep list as is
    }
  }

  const existingSlugs = [];
  return list.map((p) => {
    const slug = p.slug || generateSlug(p.name, p.locality, p.city, existingSlugs);
    existingSlugs.push(slug);
    const images = getRealPropertyImages(p);
    
    const carpetArea = p["Carpet Area (Sq Ft)"] || p.carpetArea || `${Math.round((parseInt(p.area) || 1500) * 0.78)} sq ft`;
    const floorDetails = p["Floor Details"] || p.floorDetails || "Upper Floor (12 Floors Building)";
    const furnishingStatus = p["Furnishing Status"] || p.furnishingStatus || p.furnished || "Semi-Furnished";
    const bathroomsBalconies = p["Bathrooms & Balconies"] || p.bathroomsBalconies || `${p.bhk || 3} Baths, 1 Balcony`;
    const fullStreetAddress = p["Full Street Address"] || p.fullStreetAddress || p.address || `${p.name}, ${p.locality}, ${p.city}, Gujarat`;
    const contactPhone = p["Builder Contact Number"] || p.builderContactNumber || p.phone;
    const contactPerson = p["Builder Contact Person"] || p.builderContactPerson || "Kishan Vekariya (Sales Lead)";

    return { 
      ...p, 
      title: p.title || p.name,
      slug, 
      images, 
      vastuScore: p.vastuScore || 90,
      floorPlans: p.floorPlans || [],
      carpetArea, 
      floorDetails, 
      furnishingStatus, 
      bathroomsBalconies, 
      address: fullStreetAddress,
      contactPhone,
      contactPerson
    };
  });
};

export const getPropertyBySlugOrId = (slugOrId) => {
  if (!slugOrId) return getAllProperties()[0];
  const all = getAllProperties();
  const target = decodeURIComponent(String(slugOrId)).toLowerCase().trim();

  const found = all.find((p) => 
    String(p.id) === target || 
    String(p.slug || "").toLowerCase().trim() === target ||
    String(p.name || "").toLowerCase().trim() === target
  );

  return found || all[0];
};
