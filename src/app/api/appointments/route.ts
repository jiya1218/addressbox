import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { apiError, requireSession } from "@/lib/api-auth";
import { appointmentSchema } from "@/schemas/marketplace";

export async function GET() {
  const auth = await requireSession();
  if ("error" in auth) return auth.error;
  try {
    const data = await db.appointment.findMany({ where: { OR: [{ userId: auth.user.id }, { property: { createdById: auth.user.id } }] }, include: { property: { select: { id: true, title: true, slug: true } }, user: { select: { id: true, name: true, email: true } } }, orderBy: { date: "asc" } });
    return NextResponse.json({ data });
  } catch (error) { return apiError(error); }
}

export async function POST(request: NextRequest) {
  const auth = await requireSession();
  if ("error" in auth) return auth.error;
  try {
    const parsed = appointmentSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    const property = await db.property.findFirst({ where: { id: parsed.data.propertyId, listingStatus: "PUBLISHED" }, select: { title: true, createdById: true } });
    if (!property) return NextResponse.json({ error: "Property not found" }, { status: 404 });
    const appointment = await db.appointment.create({ data: { ...parsed.data, userId: auth.user.id } });
    await db.notification.create({ data: { userId: property.createdById, title: "Viewing requested", content: `A viewing was requested for ${property.title}.` } });
    return NextResponse.json({ data: appointment }, { status: 201 });
  } catch (error) { return apiError(error); }
}
