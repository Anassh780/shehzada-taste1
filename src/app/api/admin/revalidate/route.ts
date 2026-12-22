import { revalidatePath, revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";
import { MENU_TAG } from "@/lib/menu-source";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!verifyAdminSession(session)) {
    return new NextResponse(null, {
      status: 303,
      headers: { Location: "/admin?error=auth" },
    });
  }

  revalidateTag(MENU_TAG, { expire: 0 });
  revalidatePath("/");

  return new NextResponse(null, {
    status: 303,
    headers: { Location: "/admin?refreshed=1" },
  });
}
