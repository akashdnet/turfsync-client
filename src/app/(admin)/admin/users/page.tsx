"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Ban, CheckCircle2, RotateCcw, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  AUTH_CHANGE_EVENT,
  USER_STORAGE_KEY,
  getAccessToken,
  getStoredUser,
  isAccessTokenValid,
} from "@/lib/auth";
import { axiosInstance } from "@/lib/axiosInstance";
import { formatDate, getErrorMessage } from "@/lib/utils";
import type { ApiResponse, User, UserRole, UserStatus } from "@/types";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Pagination } from "@/components/shared/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Skeleton } from "@/components/ui/Skeleton";

type RoleFilter = "ALL" | UserRole;
type StatusFilter = "ALL" | UserStatus;

const PAGE_LIMIT = 8;

function subscribeToAuth(onStoreChange: () => void): () => void {
  const handleStorage = (event: StorageEvent): void => {
    if (event.key === USER_STORAGE_KEY || event.key === null) {
      onStoreChange();
    }
  };

  window.addEventListener(AUTH_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getAuthSnapshot(): string | null {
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

function getServerAuthSnapshot(): undefined {
  return undefined;
}

export default function AdminUsersPage() {
  const queryClient = useQueryClient();
  const [searchDraft, setSearchDraft] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [page, setPage] = useState(1);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  const authSnapshot = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshot,
    getServerAuthSnapshot
  );

  const currentUser: User | null = useMemo(() => {
    if (!authSnapshot) {
      return null;
    }
    return getStoredUser();
  }, [authSnapshot]);

  useEffect(() => {
    const trimmed = searchDraft.trim();
    if (trimmed === search) {
      return;
    }

    const timer = window.setTimeout(() => {
      setSearch(trimmed);
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [searchDraft, search]);

  const usersQuery = useQuery({
    queryKey: ["admin-users", search, roleFilter, statusFilter, page],
    queryFn: async () => {
      const params: Record<string, string | number> = {
        page,
        limit: PAGE_LIMIT,
      };
      if (search) {
        params.search = search;
      }
      if (roleFilter !== "ALL") {
        params.role = roleFilter;
      }
      if (statusFilter !== "ALL") {
        params.status = statusFilter;
      }

      const response = await axiosInstance.get<ApiResponse<User[]>>("/users", {
        params,
      });
      return response.data;
    },
  });

  const roleMutation = useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: UserRole }) => {
      setBusyUserId(userId);
      const response = await axiosInstance.patch<ApiResponse<User>>(
        `/users/${userId}/role`,
        { role }
      );
      return response.data;
    },
    onSuccess: (_data, variables) => {
      toast.success(`User role updated to ${variables.role}.`);
      void queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Could not update user role."));
    },
    onSettled: () => {
      setBusyUserId(null);
    },
  });

  const statusMutation = useMutation({
    mutationFn: async ({
      userId,
      status,
    }: {
      userId: string;
      status: UserStatus;
    }) => {
      setBusyUserId(userId);
      const response = await axiosInstance.patch<ApiResponse<User>>(
        `/users/${userId}/status`,
        { status }
      );
      return response.data;
    },
    onSuccess: (_data, variables) => {
      toast.success(
        variables.status === "BLOCKED"
          ? "User account blocked."
          : "User account reactivated."
      );
      void queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Could not update user status."));
    },
    onSettled: () => {
      setBusyUserId(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (userId: string) => {
      const response = await axiosInstance.delete<ApiResponse<null>>(
        `/users/${userId}`
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("User removed successfully.");
      setDeletingUser(null);
      void queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Could not remove user."));
    },
  });

  const handleResetFilters = (): void => {
    setSearchDraft("");
    setSearch("");
    setRoleFilter("ALL");
    setStatusFilter("ALL");
    setPage(1);
  };

  const hasFilters =
    search.length > 0 || roleFilter !== "ALL" || statusFilter !== "ALL";
  const isAnyMutating =
    roleMutation.isPending ||
    statusMutation.isPending ||
    deleteMutation.isPending;

  const users = usersQuery.data?.data ?? [];
  const meta = usersQuery.data?.meta;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          User Management
        </h1>
        <p className="text-sm text-slate-600">
          Search accounts, update roles, block or unblock access, and remove
          inactive users.
        </p>
      </div>

      <section
        aria-label="Filter users"
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-5">
            <Input
              label="Search Users"
              type="search"
              value={searchDraft}
              onChange={(event) => setSearchDraft(event.target.value)}
              placeholder="Search by name or email..."
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>

          <div className="space-y-1.5 md:col-span-3">
            <label
              htmlFor="admin-user-role-filter"
              className="block text-sm font-medium text-slate-700"
            >
              Role
            </label>
            <select
              id="admin-user-role-filter"
              value={roleFilter}
              onChange={(event) => {
                setRoleFilter(event.target.value as RoleFilter);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="ALL">All Roles</option>
              <option value="PLAYER">Player</option>
              <option value="OWNER">Owner</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <div className="space-y-1.5 md:col-span-3">
            <label
              htmlFor="admin-user-status-filter"
              className="block text-sm font-medium text-slate-700"
            >
              Status
            </label>
            <select
              id="admin-user-status-filter"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value as StatusFilter);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>

          <div className="flex items-end md:col-span-1">
            <Button
              variant="outline"
              onClick={handleResetFilters}
              disabled={!hasFilters}
              className="w-full"
              aria-label="Reset filters"
              title="Reset filters"
              leftIcon={<RotateCcw className="h-4 w-4" />}
            >
              <span className="md:sr-only">Reset</span>
            </Button>
          </div>
        </div>
      </section>

      <Card>
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Accounts</CardTitle>
            {meta ? (
              <span className="text-xs font-medium text-slate-500">
                {meta.total} {meta.total === 1 ? "user" : "users"}
              </span>
            ) : null}
          </div>
        </CardHeader>

        <CardContent className="pt-5">
          {usersQuery.isLoading ? (
            <div className="space-y-3" role="status" aria-busy="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-14 w-full" />
              ))}
            </div>
          ) : usersQuery.isError ? (
            <ErrorState
              title="Could not load users"
              message={getErrorMessage(usersQuery.error)}
              onRetry={() => {
                void usersQuery.refetch();
              }}
            />
          ) : users.length === 0 ? (
            <EmptyState
              title="No users found"
              description="Try adjusting your search or filter selections."
              action={
                hasFilters ? (
                  <Button variant="outline" onClick={handleResetFilters}>
                    Reset Filters
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="pb-3 pr-4">User</th>
                      <th className="pb-3 px-4">Role</th>
                      <th className="pb-3 px-4">Status</th>
                      <th className="pb-3 px-4">Joined</th>
                      <th className="pb-3 pl-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users.map((account) => {
                      const isSelf = currentUser?.id === account.id;
                      const isRowBusy =
                        isAnyMutating && busyUserId === account.id;
                      const nextStatus: UserStatus =
                        account.status === "ACTIVE" ? "BLOCKED" : "ACTIVE";

                      return (
                        <tr
                          key={account.id}
                          className="transition-colors hover:bg-slate-50/70"
                        >
                          <td className="py-4 pr-4">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-slate-900">
                                {account.name}
                              </span>
                              {isSelf ? (
                                <Badge variant="emerald">Current user</Badge>
                              ) : null}
                            </div>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {account.email}
                            </p>
                          </td>

                          <td className="py-4 px-4">
                            {isSelf ? (
                              <StatusBadge value={account.role} />
                            ) : (
                              <select
                                aria-label={`Change role for ${account.name}`}
                                value={account.role}
                                disabled={isAnyMutating}
                                onChange={(event) =>
                                  roleMutation.mutate({
                                    userId: account.id,
                                    role: event.target.value as UserRole,
                                  })
                                }
                                className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                <option value="PLAYER">PLAYER</option>
                                <option value="OWNER">OWNER</option>
                                <option value="ADMIN">ADMIN</option>
                              </select>
                            )}
                          </td>

                          <td className="py-4 px-4">
                            <StatusBadge value={account.status} />
                          </td>

                          <td className="py-4 px-4 text-xs text-slate-600 whitespace-nowrap">
                            {account.createdAt
                              ? formatDate(account.createdAt)
                              : "—"}
                          </td>

                          <td className="py-4 pl-4 text-right">
                            {isSelf ? (
                              <span className="text-xs font-medium text-slate-400">
                                Current user
                              </span>
                            ) : (
                              <div className="inline-flex items-center justify-end gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  disabled={isAnyMutating}
                                  isLoading={isRowBusy && statusMutation.isPending}
                                  onClick={() =>
                                    statusMutation.mutate({
                                      userId: account.id,
                                      status: nextStatus,
                                    })
                                  }
                                  leftIcon={
                                    account.status === "ACTIVE" ? (
                                      <Ban className="h-3.5 w-3.5 text-amber-600" />
                                    ) : (
                                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                                    )
                                  }
                                >
                                  {account.status === "ACTIVE"
                                    ? "Block"
                                    : "Unblock"}
                                </Button>

                                <Button
                                  variant="ghost"
                                  size="sm"
                                  disabled={isAnyMutating}
                                  onClick={() => setDeletingUser(account)}
                                  className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                                  leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                                >
                                  Delete
                                </Button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {meta ? (
                <Pagination
                  page={meta.page}
                  totalPage={meta.totalPage}
                  totalItems={meta.total}
                  onPageChange={(nextPage) => setPage(nextPage)}
                />
              ) : null}
            </>
          )}
        </CardContent>
      </Card>

      <Modal
        isOpen={Boolean(deletingUser)}
        onClose={() => {
          if (!deleteMutation.isPending) {
            setDeletingUser(null);
          }
        }}
        size="sm"
        title="Remove User"
        description="This account will be deactivated and hidden from active user listings."
      >
        {deletingUser ? (
          <div className="space-y-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
              <p className="font-semibold text-slate-900">
                {deletingUser.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                {deletingUser.email} · {deletingUser.role}
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                disabled={deleteMutation.isPending}
                onClick={() => setDeletingUser(null)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                isLoading={deleteMutation.isPending}
                disabled={deleteMutation.isPending}
                onClick={() => deleteMutation.mutate(deletingUser.id)}
              >
                Confirm Delete
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
