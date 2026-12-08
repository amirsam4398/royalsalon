import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  // پنهان‌سازی امضای تکنولوژی و سخت‌سازی هدرهای امنیتی
  res.headers.delete("x-powered-by");
  res.headers.set("Server", "RoyalShield-PQC-Edge");
  res.headers.set("X-Security-Profile", "Hybrid-PQC-SHA3-AES256");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(self)"
  );

  // مسدودسازی مسیرهای حساس اسکن ربات‌ها
  const pathname = req.nextUrl.pathname.toLowerCase();
  if (
    pathname.includes(".env") ||
    pathname.includes("wp-admin") ||
    pathname.includes("phpmyadmin") ||
    pathname.includes(".git")
  ) {
    return new NextResponse("Access Denied", { status: 403 });
  }

  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
