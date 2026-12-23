import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import type { JwtPayload, User, UserRole, UserStatus } from "@/types";

export const ACCESS_TOKEN_COOKIE = "accessToken";
export const USER_STORAGE_KEY = "turfsync_user";
export const AUTH_CHANGE_EVENT = "turfsync-auth-change";

const ROLE_DASHBOARD_MAP: Record<UserRole, string> = {
  PLAYER: "/player/dashboard",
  OWNER: "/owner/dashboard",
  ADMIN: "/admin/dashboard",
};

export function isUserRole(value: unknown): value is UserRole {
  return value === "PLAYER" || value === "OWNER" || value === "ADMIN";
}

function isUserStatus(value: unknown): value is UserStatus {
  return value === "ACTIVE" || value === "BLOCKED";
}

function isStoredUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.email === "string" &&
    isUserRole(candidate.role) &&
    isUserStatus(candidate.status)
  );
}

function notifyAuthChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}

export function setAuthSession(token: string, user: User): void {
  const isSecure =
    typeof window !== "undefined" && window.location.protocol === "https:";

  Cookies.set(ACCESS_TOKEN_COOKIE, token, {
    expires: 7,
    sameSite: "lax",
    path: "/",
    secure: isSecure,
  });

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage quota or privacy-mode errors; cookie holds the session token.
    }
  }

  notifyAuthChange();
}

export function clearAuthSession(): void {
  Cookies.remove(ACCESS_TOKEN_COOKIE, { path: "/" });
  Cookies.remove(ACCESS_TOKEN_COOKIE);

  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // Ignore storage access errors.
    }
  }

  notifyAuthChange();
}

let logoutInProgress = false;

export function isLogoutInProgress(): boolean {
  return logoutInProgress;
}

export function performLogout(redirectTo = "/login"): void {
  logoutInProgress = true;
  clearAuthSession();
  if (typeof window !== "undefined") {
    window.location.replace(redirectTo);
  }
}

export function getAuthSnapshotFromStorage(): string | null {
  const token = getAccessToken();
  if (!token || !isAccessTokenValid(token)) {
    return null;
  }
  try {
    return window.localStorage.getItem(USER_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function getAccessToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return Cookies.get(ACCESS_TOKEN_COOKIE) ?? null;
}

export function getStoredUser(): User | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    return isStoredUser(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function isAccessTokenValid(token: string): boolean {
  try {
    const decoded = jwtDecode<Partial<JwtPayload>>(token);
    return (
      typeof decoded.exp === "number" &&
      decoded.exp * 1000 > Date.now() &&
      isUserRole(decoded.role)
    );
  } catch {
    return false;
  }
}

export function getDashboardPathByRole(role: UserRole): string {
  return ROLE_DASHBOARD_MAP[role];
}

export function resolvePostAuthRedirect(
  redirectParam: string | null | undefined,
  role: UserRole
): string {
  if (
    typeof redirectParam === "string" &&
    redirectParam.startsWith("/") &&
    !redirectParam.startsWith("//") &&
    !redirectParam.startsWith("/\\")
  ) {
    return redirectParam;
  }
  return getDashboardPathByRole(role);
}
