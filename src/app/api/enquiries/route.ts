import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { apiError, requireSession } from "@/lib/api-auth";
import { enquirySchema } from "@/schemas/marketplace";

export async function GET() {
  const auth = await requireSession(["SELLER", "AGENT", "BUILDER", "ADMIN", "SUPER_ADMIN"]);
  if ("error" in auth) return auth.error;
  try {
    const where = ["ADMIN", "SUPER_ADMIN"].includes(auth.user.role) ? {} : { recipientId: auth.user.id };
    const data = await db.enquiry.findMany({ where, include: { property: { select: { id: true, title: true, slug: true } }, sender: { select: { id: true, name: true, email: true } } }, orderBy: { createdAt: "desc" }, take: 100 });
    return NextResponse.json({ data });
  } catch (error) { return apiError(error); }
}

export async function POST(request: NextRequest) {
  try {
    const parsed = enquirySchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    const property = await db.property.findFirst({ where: { id: parsed.data.propertyId, listingStatus: "PUBLISHED" }, select: { id: true, createdById: true, title: true } });
    if (!property) return NextResponse.json({ error: "Property not found" }, { status: 404 });
    const auth = await requireSession();
    const senderId = "user" in auth ? auth.user.id : null;
    const enquiry = await db.enquiry.create({ data: { ...parsed.data, recipientId: property.createdById, senderId } });
    await db.notification.create({ data: { userId: property.createdById, title: "New property enquiry", content: `A buyer has enquired about ${property.title}.` } });
    return NextResponse.json({ data: enquiry, message: "Your enquiry has been sent." }, { status: 201 });
  } catch (error) { return apiError(error); }
}
