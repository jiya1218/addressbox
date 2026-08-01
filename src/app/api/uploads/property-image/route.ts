import { NextRequest, NextResponse } from "next/server";
import { apiError, requireSession } from "@/lib/api-auth";
import { PROPERTY_IMAGE_BUCKET, supabaseAdmin } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  const auth = await requireSession(["SELLER", "AGENT", "BUILDER", "ADMIN", "SUPER_ADMIN"]);
  if ("error" in auth) return auth.error;
  try {
    if (!supabaseAdmin) return NextResponse.json({ error: "Supabase Storage is not configured" }, { status: 503 });
    const { filename, contentType, size } = await request.json();
    if (typeof filename !== "string" || !/^image\/(jpeg|png|webp)$/.test(contentType) || !Number.isFinite(size) || size > 10 * 1024 * 1024) return NextResponse.json({ error: "Use a JPEG, PNG, or WebP image up to 10 MB." }, { status: 400 });
    const extension = filename.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${auth.user.id}/${crypto.randomUUID()}.${extension}`;
    const { data, error } = await supabaseAdmin.storage.from(PROPERTY_IMAGE_BUCKET).createSignedUploadUrl(path);
    if (error || !data) return NextResponse.json({ error: error?.message || "Unable to prepare upload" }, { status: 500 });
    const { data: publicUrl } = supabaseAdmin.storage.from(PROPERTY_IMAGE_BUCKET).getPublicUrl(path);
    return NextResponse.json({ path, token: data.token, signedUrl: data.signedUrl, publicUrl: publicUrl.publicUrl });
  } catch (error) { return apiError(error); }
}
