import { NextRequest, NextResponse } from "next/server";
import { Prisma, PropertyListingStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { apiError, requireSession } from "@/lib/api-auth";
import { ensureLocation, propertyInclude, searchWhere, toPropertyCard, uniqueSlug } from "@/lib/properties";
import { propertyInputSchema, propertySearchSchema } from "@/schemas/marketplace";

export async function GET(request: NextRequest) {
  try {
    const input = propertySearchSchema.parse(Object.fromEntries(request.nextUrl.searchParams));
    const where = searchWhere(input);
    const [total, properties] = await db.$transaction([
      db.property.count({ where }),
      db.property.findMany({
        where,
        include: propertyInclude,
        orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
        skip: (input.page - 1) * input.limit,
        take: input.limit,
      }),
    ]);
    return NextResponse.json({ data: properties.map(toPropertyCard), pagination: { page: input.page, limit: input.limit, total, pages: Math.ceil(total / input.limit) } });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientInitializationError) {
      return NextResponse.json({ error: "Database is not configured. Set DATABASE_URL for Supabase Postgres." }, { status: 503 });
    }
    return apiError(error);
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireSession(["SELLER", "AGENT", "BUILDER", "ADMIN", "SUPER_ADMIN"]);
  if ("error" in auth) return auth.error;
  try {
    const parsed = propertyInputSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    const input = parsed.data;
    const { city, area } = await ensureLocation(input.city, input.locality);
    const property = await db.property.create({
      data: {
        title: input.title,
        slug: await uniqueSlug(input.title),
        description: input.description,
        purpose: input.purpose,
        type: input.type,
        category: input.category,
        price: input.price,
        negotiable: input.negotiable,
        area: input.area,
        bedrooms: input.bedrooms,
        bathrooms: input.bathrooms,
        parking: input.parking,
        furnished: input.furnished,
        status: input.status,
        reraId: input.reraId || null,
        address: input.address,
        cityId: city.id,
        areaId: area.id,
        createdById: auth.user.id,
        listingStatus: input.submit ? PropertyListingStatus.PENDING_REVIEW : PropertyListingStatus.DRAFT,
        images: { create: input.imageUrls.map((url, index) => ({ url, isCover: index === 0 })) },
        amenities: { create: input.amenities.map((name) => ({ amenity: { connectOrCreate: { where: { name }, create: { name } } } })) },
      },
      include: propertyInclude,
    });
    await db.auditLog.create({ data: { userId: auth.user.id, action: input.submit ? "PROPERTY_SUBMITTED" : "PROPERTY_DRAFTED", details: property.id } });
    return NextResponse.json({ data: toPropertyCard(property) }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
