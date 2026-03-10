// Secure the /protected routes
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(_request: NextRequest) {
  // No logic for now, just continue the request.
  return NextResponse.next();
}

// Optional: limit where middleware runs (here: all routes)
export const config = {
  matcher: ["/:path*"],
};
