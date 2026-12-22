import { NextResponse, type NextRequest } from "next/server";
import type { UserRole } from "@/types";

const ACCESS_TOKEN_COOKIE = "accessToken";

const ROLE_DASHBOARD_MAP: Record<UserRole, string> = {
  PLAYER: "/player/dashboard",
  OWNER: "/owner/dashboard",
  ADMIN: "/admin/dashboard",
};

interface DecodedToken {
  role: UserRole;
  exp: number;
}

function isUserRole(value: unknown): value is UserRole {
  return value === "PLAYER" || value === "OWNER" || value === "ADMIN";
}

function decodeBase64Url(segment: string): string | null {
  try {
    const normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
    const padding = "=".repeat((4 - (normalized.length % 4)) % 4);
    const binary = atob(normalized + padding);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

function parseValidJwt(token: string | undefined): DecodedToken | null {
  if (!token) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 3) {
    return null;
  }

  const payloadSegment = parts[1];
  if (!payloadSegment) {
    return null;
  }

  const decodedJson = decodeBase64Url(payloadSegment);
  if (!decodedJson) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(decodedJson);
    if (typeof parsed !== "object" || parsed === null) {
      return null;
    }

    const payload = parsed as Record<string, unknown>;
    if (
      typeof payload.exp !== "number" ||
      payload.exp * 1000 <= Date.now() ||
      !isUserRole(payload.role)
    ) {
      return null;
    }

    return {
      role: payload.role,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

function getRequiredRoleForPath(pathname: string): UserRole | null {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return "ADMIN";
  }
  if (pathname === "/owner" || pathname.startsWith("/owner/")) {
    return "OWNER";
  }
  if (pathname === "/player" || pathname.startsWith("/player/")) {
    return "PLAYER";
  }
  return null;
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;
  const rawToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const decoded = parseValidJwt(rawToken);

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  if (isAuthPage) {
    if (decoded) {
      return NextResponse.redirect(
        new URL(ROLE_DASHBOARD_MAP[decoded.role], request.url)
      );
    }
    return NextResponse.next();
  }

  const requiredRole = getRequiredRoleForPath(pathname);
  if (!requiredRole) {
    return NextResponse.next();
  }

  if (!decoded) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", `${pathname}${search}`);
    const response = NextResponse.redirect(loginUrl);
    if (rawToken) {
      response.cookies.delete(ACCESS_TOKEN_COOKIE);
    }
    return response;
  }

  if (decoded.role !== requiredRole) {
    return NextResponse.redirect(
      new URL(ROLE_DASHBOARD_MAP[decoded.role], request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/player/:path*",
    "/owner/:path*",
    "/admin/:path*",
    "/login",
    "/signup",
  ],
};
