import { Prisma, PropertyListingStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { propertySearchSchema } from "@/schemas/marketplace";

export const propertyInclude = {
  city: true,
  areaLocality: true,
  images: { orderBy: { isCover: "desc" as const } },
  amenities: { include: { amenity: true } },
  createdBy: { select: { id: true, name: true } },
} satisfies Prisma.PropertyInclude;

export type PropertyWithRelations = Prisma.PropertyGetPayload<{ include: typeof propertyInclude }>;

export function toPropertyCard(property: PropertyWithRelations) {
  return {
    id: property.id,
    slug: property.slug,
    title: property.title,
    purpose: property.purpose,
    type: property.type,
    category: property.category,
    price: property.price,
    area: property.area,
    bedrooms: property.bedrooms,
    city: property.city.name,
    locality: property.areaLocality.name,
    isVerified: property.isVerified,
    isFeatured: property.isFeatured,
    status: property.listingStatus,
    image: property.images[0]?.url ?? null,
    createdAt: property.createdAt,
  };
}

export function searchWhere(input: ReturnType<typeof propertySearchSchema.parse>) {
  const where: Prisma.PropertyWhereInput = { listingStatus: PropertyListingStatus.PUBLISHED };
  if (input.purpose) where.purpose = input.purpose;
  if (input.city) where.city = { name: input.city };
  if (input.category) where.category = { equals: input.category, mode: "insensitive" };
  if (input.bedrooms !== undefined) where.bedrooms = input.bedrooms;
  if (input.furnished) where.furnished = input.furnished;
  if (input.status) where.status = input.status;
  if (input.verified) where.isVerified = input.verified === "true";
  if (input.featured) where.isFeatured = input.featured === "true";
  if (input.minPrice !== undefined || input.maxPrice !== undefined) where.price = { gte: input.minPrice, lte: input.maxPrice };
  if (input.query) {
    where.OR = [
      { title: { contains: input.query, mode: "insensitive" } },
      { category: { contains: input.query, mode: "insensitive" } },
      { city: { name: { contains: input.query, mode: "insensitive" } } },
      { areaLocality: { name: { contains: input.query, mode: "insensitive" } } },
    ];
  }
  return where;
}

export async function ensureLocation(cityName: "Ahmedabad" | "Gandhinagar", localityName: string) {
  const country = await db.country.upsert({ where: { name: "India" }, update: {}, create: { name: "India" } });
  const state = await db.state.upsert({ where: { name: "Gujarat" }, update: {}, create: { name: "Gujarat", countryId: country.id } });
  const city = await db.city.upsert({ where: { name: cityName }, update: {}, create: { name: cityName, stateId: state.id } });
  const area = await db.area.upsert({ where: { name_cityId: { name: localityName, cityId: city.id } }, update: {}, create: { name: localityName, cityId: city.id } });
  return { city, area };
}

export async function uniqueSlug(title: string) {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 70) || "property";
  const count = await db.property.count({ where: { slug: { startsWith: base } } });
  return count ? `${base}-${count + 1}` : base;
}
