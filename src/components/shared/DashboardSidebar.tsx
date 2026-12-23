"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  CalendarCheck,
  Compass,
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  AUTH_CHANGE_EVENT,
  USER_STORAGE_KEY,
  getAuthSnapshotFromStorage,
  getStoredUser,
  isLogoutInProgress,
  performLogout,
} from "@/lib/auth";
import { cn } from "@/lib/utils";
import type { User, UserRole } from "@/types";
import { StatusBadge } from "@/components/dashboard/StatusBadge";

interface NavItem {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
}

const ROLE_NAV_ITEMS: Record<UserRole, readonly NavItem[]> = {
  PLAYER: [
    {
      href: "/player/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/turfs",
      label: "Browse Turfs",
      icon: Compass,
    },
    {
      href: "/",
      label: "Home",
      icon: Home,
      exact: true,
    },
  ],
  OWNER: [
    {
      href: "/owner/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/owner/turfs",
      label: "My Turfs",
      icon: Building2,
    },
    {
      href: "/owner/bookings",
      label: "Bookings",
      icon: CalendarCheck,
    },
    {
      href: "/turfs",
      label: "Browse Turfs",
      icon: Compass,
    },
  ],
  ADMIN: [
    {
      href: "/admin/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/admin/users",
      label: "Users",
      icon: Users,
    },
    {
      href: "/admin/payments",
      label: "Payments",
      icon: CreditCard,
    },
    {
      href: "/turfs",
      label: "Browse Turfs",
      icon: Compass,
    },
  ],
};

function subscribeToAuth(onStoreChange: () => void): () => void {
  const handleStorage = (event: StorageEvent): void => {
    if (event.key === USER_STORAGE_KEY || event.key === null) {
      onStoreChange();
    }
  };

  window.addEventListener(AUTH_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorage);
  window.addEventListener("focus", onStoreChange);

  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("focus", onStoreChange);
  };
}

function getServerAuthSnapshot(): undefined {
  return undefined;
}

export interface DashboardSidebarProps {
  role: UserRole;
}

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const [mobileOpen, setMobileOpen] = useState(false);

  const authSnapshot = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshotFromStorage,
    getServerAuthSnapshot
  );

  const mounted = authSnapshot !== undefined;
  const user: User | null = useMemo(() => {
    if (!authSnapshot) {
      return null;
    }
    return getStoredUser();
  }, [authSnapshot]);

  // If the session is cleared (e.g. from another tab or expired token), leave the dashboard immediately.
  useEffect(() => {
    if (mounted && !user && !isLogoutInProgress()) {
      void queryClient.cancelQueries();
      queryClient.clear();
      window.location.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [mounted, user, pathname, queryClient]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleLogout = (): void => {
    setMobileOpen(false);
    void queryClient.cancelQueries();
    queryClient.clear();
    toast.success("Logged out successfully");
    performLogout("/login");
  };

  const navItems = ROLE_NAV_ITEMS[role];

  const renderSidebarContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col bg-zinc-950 text-stone-200">
      <div className="flex h-16 items-center justify-between border-b border-zinc-900 px-5">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime-400 text-zinc-950">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <line x1="12" y1="5" x2="12" y2="19" />
              <circle cx="12" cy="12" r="2.5" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Turf<span className="text-lime-400">Sync</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white lg:hidden cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="px-4 pt-5 pb-2">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          {role === "PLAYER"
            ? "Player Menu"
            : role === "OWNER"
              ? "Owner Menu"
              : "Admin Menu"}
        </p>
      </div>

      <nav className="flex-1 space-y-1 px-3" aria-label="Dashboard navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400",
                isActive
                  ? "bg-lime-400 text-zinc-950 shadow-sm"
                  : "text-stone-300 hover:bg-zinc-900 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-zinc-900 p-4 space-y-3">
        {mounted && user ? (
          <div className="rounded-lg bg-zinc-900/80 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-sm font-semibold text-white">
                {user.name}
              </p>
              <StatusBadge value={user.role} />
            </div>
            <p className="mt-1 truncate text-xs text-zinc-400">{user.email}</p>
          </div>
        ) : (
          <div className="h-14 animate-pulse rounded-lg bg-zinc-900" />
        )}

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/50 px-3 py-2 text-sm font-medium text-stone-200 transition-colors hover:border-rose-500/40 hover:bg-rose-500/15 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 cursor-pointer"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-stone-200 bg-white px-4 lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime-400 text-zinc-950">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <line x1="12" y1="5" x2="12" y2="19" />
              <circle cx="12" cy="12" r="2.5" />
            </svg>
          </span>
          <span className="text-base font-bold tracking-tight text-zinc-950">
            Turf<span className="text-lime-700">Sync</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-700 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {renderSidebarContent()}
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
          <div
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-xs"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-[82vw] shadow-xl">
            {renderSidebarContent(() => setMobileOpen(false))}
          </div>
        </div>
      ) : null}
    </>
  );
}
