import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";

export type MarketplaceRole =
  | "BUYER"
  | "SELLER"
  | "BUILDER"
  | "AGENT"
  | "AGENCY"
  | "MODERATOR"
  | "ADMIN"
  | "SUPER_ADMIN";

export async function requireSession(roles?: MarketplaceRole[]) {
  const session = await getServerSession(authOptions);
  const user = session?.user as ({ id?: string; role?: MarketplaceRole } | undefined);
  if (!user?.id || !user.role) {
    return { error: NextResponse.json({ error: "Authentication required" }, { status: 401 }) };
  }
  if (roles && !roles.includes(user.role)) {
    return { error: NextResponse.json({ error: "You do not have permission for this action" }, { status: 403 }) };
  }
  return { user: { id: user.id, role: user.role } };
}

export function apiError(error: unknown) {
  console.error(error);
  return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}
