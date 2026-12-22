"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import {
  Building2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { axiosInstance } from "@/lib/axiosInstance";
import { resolvePostAuthRedirect, setAuthSession } from "@/lib/auth";
import { getErrorMessage } from "@/lib/utils";
import type { ApiResponse, AuthSessionData, UserRole } from "@/types";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

interface DemoAccount {
  label: string;
  role: UserRole;
  email: string;
  password: string;
  hint: string;
  icon: typeof UserIcon;
}

const DEMO_ACCOUNTS: readonly DemoAccount[] = [
  {
    label: "Demo Player",
    role: "PLAYER",
    email: "player@turfsync.com",
    password: "Player@123",
    hint: "Browse venues & book slots",
    icon: UserIcon,
  },
  {
    label: "Demo Owner",
    role: "OWNER",
    email: "owner@turfsync.com",
    password: "Owner@123",
    hint: "Manage turfs & requests",
    icon: Building2,
  },
  {
    label: "Demo Admin",
    role: "ADMIN",
    email: "admin@turfsync.com",
    password: "Admin@123",
    hint: "Manage users & payments",
    icon: ShieldCheck,
  },
];

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";
const IS_GOOGLE_CONFIGURED =
  GOOGLE_CLIENT_ID.trim().length > 0 &&
  GOOGLE_CLIENT_ID !== "your-google-oauth-client-id.apps.googleusercontent.com";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");

  const [showPassword, setShowPassword] = useState(false);
  const [activeDemoRole, setActiveDemoRole] = useState<UserRole | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleAuthSuccess = (sessionData: AuthSessionData): void => {
    setAuthSession(sessionData.accessToken, sessionData.user);
    toast.success(`Welcome back, ${sessionData.user.name}!`);
    const targetPath = resolvePostAuthRedirect(
      redirectParam,
      sessionData.user.role
    );
    router.replace(targetPath);
  };

  const loginMutation = useMutation({
    mutationFn: async (values: LoginFormValues) => {
      const response = await axiosInstance.post<ApiResponse<AuthSessionData>>(
        "/auth/login",
        values
      );
      return response.data;
    },
    onSuccess: (payload) => {
      if (!payload.data?.accessToken || !payload.data?.user) {
        toast.error("Unexpected login response. Please try again.");
        return;
      }
      handleAuthSuccess(payload.data);
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Invalid email or password."));
    },
    onSettled: () => {
      setActiveDemoRole(null);
    },
  });

  const googleLoginMutation = useMutation({
    mutationFn: async (idToken: string) => {
      const response = await axiosInstance.post<ApiResponse<AuthSessionData>>(
        "/auth/google",
        { idToken }
      );
      return response.data;
    },
    onSuccess: (payload) => {
      if (!payload.data?.accessToken || !payload.data?.user) {
        toast.error("Google sign-in failed. Please try again.");
        return;
      }
      handleAuthSuccess(payload.data);
    },
    onError: (error: unknown) => {
      toast.error(
        getErrorMessage(error, "Could not sign in with Google right now.")
      );
    },
  });

  const isSubmitting =
    loginMutation.isPending || googleLoginMutation.isPending;

  const onSubmit = (values: LoginFormValues): void => {
    setActiveDemoRole(null);
    loginMutation.mutate(values);
  };

  const handleDemoLogin = (account: DemoAccount): void => {
    setValue("email", account.email, { shouldValidate: true });
    setValue("password", account.password, { shouldValidate: true });
    setActiveDemoRole(account.role);
    loginMutation.mutate({
      email: account.email,
      password: account.password,
    });
  };

  const handleGoogleSuccess = (response: CredentialResponse): void => {
    if (!response.credential) {
      toast.error("Google did not return a valid sign-in token.");
      return;
    }
    googleLoginMutation.mutate(response.credential);
  };

  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
      <div className="relative hidden flex-col justify-between bg-slate-900 p-10 text-white lg:col-span-5 lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative space-y-4">
          <span className="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            Member Sign In
          </span>
          <h1 className="text-3xl font-bold leading-tight tracking-tight">
            Pick your pitch, lock your slot, and play on time.
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            Log in to book hourly matches in BDT, view upcoming games, or
            manage your turf listings and booking approvals.
          </p>
        </div>

        <div className="relative space-y-3 border-t border-slate-800 pt-6 text-sm text-slate-300">
          <div className="flex items-center justify-between gap-4">
            <span>Currency</span>
            <span className="font-semibold text-emerald-400">BDT (৳)</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Dashboards</span>
            <span className="font-semibold text-white">
              Player · Owner · Admin
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Sports</span>
            <span className="text-right font-semibold text-white">
              Football, Cricket, Badminton &amp; Tennis
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 lg:col-span-7">
        <Card className="border-0 shadow-none">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-2xl font-bold">
              Log in to TurfSync
            </CardTitle>
            <CardDescription>
              Sign in with your email and password
              {IS_GOOGLE_CONFIGURED ? " or continue with Google." : "."}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6 px-0 pb-0">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >
              <Input
                label="Email Address"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                leftIcon={<Mail className="h-4 w-4" />}
                error={errors.email?.message}
                disabled={isSubmitting}
                {...register("email")}
              />

              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                leftIcon={<Lock className="h-4 w-4" />}
                error={errors.password?.message}
                disabled={isSubmitting}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="rounded p-1 text-slate-400 transition-colors hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                }
                {...register("password")}
              />

              <Button
                type="submit"
                size="lg"
                className="w-full"
                isLoading={loginMutation.isPending && activeDemoRole === null}
                disabled={isSubmitting}
              >
                Sign in
              </Button>
            </form>

            {IS_GOOGLE_CONFIGURED ? (
              <>
                <div className="relative">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase tracking-wide">
                    <span className="bg-white px-3 font-medium text-slate-500">
                      Or continue with
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div
                    className={
                      isSubmitting ? "pointer-events-none opacity-60" : undefined
                    }
                  >
                    <GoogleLogin
                      onSuccess={handleGoogleSuccess}
                      onError={() => {
                        toast.error("Google sign-in was cancelled or failed.");
                      }}
                      theme="outline"
                      size="large"
                      shape="rectangular"
                      text="continue_with"
                    />
                  </div>
                </div>
              </>
            ) : null}

            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Quick Demo Access
                </p>
                <span className="text-xs text-slate-500">
                  Explore any role instantly
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {DEMO_ACCOUNTS.map((account) => {
                  const Icon = account.icon;
                  const isThisLoading =
                    loginMutation.isPending && activeDemoRole === account.role;

                  return (
                    <Button
                      key={account.role}
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleDemoLogin(account)}
                      isLoading={isThisLoading}
                      disabled={isSubmitting}
                      leftIcon={<Icon className="h-3.5 w-3.5 text-emerald-600" />}
                      className="h-10 w-full justify-center gap-2"
                      title={account.hint}
                    >
                      <span>{account.label}</span>
                    </Button>
                  );
                })}
              </div>
            </div>

            <p className="text-center text-sm text-slate-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-emerald-600 hover:text-emerald-700 hover:underline"
              >
                Create one
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function LoginFormSkeleton() {
  return (
    <div className="mx-auto w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Skeleton className="hidden h-96 lg:col-span-5 lg:block" />
        <div className="space-y-4 lg:col-span-7">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <Suspense fallback={<LoginFormSkeleton />}>
          <LoginFormContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
