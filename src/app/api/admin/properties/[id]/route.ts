import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { apiError, requireSession } from "@/lib/api-auth";
import { moderationSchema } from "@/schemas/marketplace";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSession(["MODERATOR", "ADMIN", "SUPER_ADMIN"]);
  if ("error" in auth) return auth.error;
  try {
    const parsed = moderationSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    const { id } = await params;
    const property = await db.property.update({ where: { id }, data: { listingStatus: parsed.data.status, rejectionReason: parsed.data.status === "REJECTED" ? parsed.data.reason || "Listing did not meet marketplace standards." : null, ...(parsed.data.isVerified !== undefined ? { isVerified: parsed.data.isVerified } : {}), ...(parsed.data.isFeatured !== undefined ? { isFeatured: parsed.data.isFeatured } : {}) } });
    await db.auditLog.create({ data: { userId: auth.user.id, action: `PROPERTY_${parsed.data.status}`, details: `${id}:${parsed.data.reason || ""}` } });
    await db.notification.create({ data: { userId: property.createdById, title: "Listing status updated", content: `${property.title} is now ${parsed.data.status.toLowerCase().replace("_", " ")}.` } });
    return NextResponse.json({ data: property });
  } catch (error) { return apiError(error); }
}
