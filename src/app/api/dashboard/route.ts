import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { apiError, requireSession } from "@/lib/api-auth";
import { propertyInclude, toPropertyCard } from "@/lib/properties";

export async function GET() {
  const auth = await requireSession();
  if ("error" in auth) return auth.error;
  try {
    const [properties, enquiries, appointments, favorites] = await Promise.all([
      db.property.findMany({ where: { createdById: auth.user.id }, include: propertyInclude, orderBy: { updatedAt: "desc" } }),
      db.enquiry.findMany({ where: { recipientId: auth.user.id }, include: { property: { select: { title: true } } }, orderBy: { createdAt: "desc" }, take: 20 }),
      db.appointment.findMany({ where: { OR: [{ userId: auth.user.id }, { property: { createdById: auth.user.id } }] }, include: { property: { select: { title: true } } }, orderBy: { date: "asc" }, take: 20 }),
      db.favorite.count({ where: { userId: auth.user.id } }),
    ]);
    return NextResponse.json({ data: { properties: properties.map(toPropertyCard), enquiries, appointments, favoriteCount: favorites } });
  } catch (error) { return apiError(error); }
}
