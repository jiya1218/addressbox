import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { apiError, requireSession } from "@/lib/api-auth";
import { propertyInclude, toPropertyCard } from "@/lib/properties";

export async function GET() {
  const auth = await requireSession();
  if ("error" in auth) return auth.error;
  try {
    const favorites = await db.favorite.findMany({ where: { userId: auth.user.id }, include: { property: { include: propertyInclude } }, orderBy: { createdAt: "desc" } });
    return NextResponse.json({ data: favorites.map((favorite) => toPropertyCard(favorite.property)) });
  } catch (error) { return apiError(error); }
}

export async function POST(request: NextRequest) {
  const auth = await requireSession();
  if ("error" in auth) return auth.error;
  try {
    const { propertyId } = await request.json();
    if (typeof propertyId !== "string") return NextResponse.json({ error: "propertyId is required" }, { status: 400 });
    const favorite = await db.favorite.upsert({ where: { userId_propertyId: { userId: auth.user.id, propertyId } }, update: {}, create: { userId: auth.user.id, propertyId } });
    return NextResponse.json({ data: favorite }, { status: 201 });
  } catch (error) { return apiError(error); }
}

export async function DELETE(request: NextRequest) {
  const auth = await requireSession();
  if ("error" in auth) return auth.error;
  try {
    const propertyId = request.nextUrl.searchParams.get("propertyId");
    if (!propertyId) return NextResponse.json({ error: "propertyId is required" }, { status: 400 });
    await db.favorite.delete({ where: { userId_propertyId: { userId: auth.user.id, propertyId } } });
    return new NextResponse(null, { status: 204 });
  } catch (error) { return apiError(error); }
}
