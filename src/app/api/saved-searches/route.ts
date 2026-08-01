import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { apiError, requireSession } from "@/lib/api-auth";
import { savedSearchSchema } from "@/schemas/marketplace";
import { Prisma } from "@prisma/client";

export async function GET() {
  const auth = await requireSession();
  if ("error" in auth) return auth.error;
  try { return NextResponse.json({ data: await db.savedSearch.findMany({ where: { userId: auth.user.id }, orderBy: { createdAt: "desc" } }) }); }
  catch (error) { return apiError(error); }
}

export async function POST(request: NextRequest) {
  const auth = await requireSession();
  if ("error" in auth) return auth.error;
  try {
    const parsed = savedSearchSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    const data = await db.savedSearch.create({
      data: {
        query: parsed.data.query,
        filters: parsed.data.filters as Prisma.InputJsonValue,
        user: { connect: { id: auth.user.id } }
      }
    });
    return NextResponse.json({ data }, { status: 201 });
  } catch (error) { return apiError(error); }
}
