import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { apiError, requireSession } from "@/lib/api-auth";
import { propertyInclude, toPropertyCard } from "@/lib/properties";
import { propertyInputSchema } from "@/schemas/marketplace";

type Context = { params: Promise<{ id: string }> };

export async function GET(_: NextRequest, { params }: Context) {
  try {
    const { id } = await params;
    const property = await db.property.findUnique({ where: { id }, include: propertyInclude });
    if (!property || property.listingStatus !== "PUBLISHED") return NextResponse.json({ error: "Property not found" }, { status: 404 });
    return NextResponse.json({ data: { ...toPropertyCard(property), description: property.description, address: property.address, bathrooms: property.bathrooms, parking: property.parking, furnished: property.furnished, amenities: property.amenities.map(({ amenity }) => amenity.name), images: property.images.map((image) => image.url), owner: property.createdBy } });
  } catch (error) { return apiError(error); }
}

export async function PATCH(request: NextRequest, { params }: Context) {
  const auth = await requireSession(["SELLER", "AGENT", "BUILDER", "ADMIN", "SUPER_ADMIN"]);
  if ("error" in auth) return auth.error;
  try {
    const { id } = await params;
    const current = await db.property.findUnique({ where: { id } });
    if (!current) return NextResponse.json({ error: "Property not found" }, { status: 404 });
    if (current.createdById !== auth.user.id && !["ADMIN", "SUPER_ADMIN"].includes(auth.user.role)) return NextResponse.json({ error: "You do not own this property" }, { status: 403 });
    const parsed = propertyInputSchema.partial().safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    const { city: cityName, locality, imageUrls, amenities, submit, ...data } = parsed.data;
    const location = cityName && locality ? await (await import("@/lib/properties")).ensureLocation(cityName, locality) : null;
    const property = await db.property.update({
      where: { id },
      data: {
        ...data,
        ...(location ? { cityId: location.city.id, areaId: location.area.id } : {}),
        ...(submit ? { listingStatus: "PENDING_REVIEW", rejectionReason: null } : {}),
        ...(imageUrls ? { images: { deleteMany: {}, create: imageUrls.map((url, index) => ({ url, isCover: index === 0 })) } } : {}),
        ...(amenities ? { amenities: { deleteMany: {}, create: amenities.map((name) => ({ amenity: { connectOrCreate: { where: { name }, create: { name } } } })) } } : {}),
      },
      include: propertyInclude,
    });
    return NextResponse.json({ data: toPropertyCard(property) });
  } catch (error) { return apiError(error); }
}
