"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { axiosInstance } from "@/lib/axiosInstance";
import { getDashboardPathByRole, setAuthSession } from "@/lib/auth";
import { cn, getErrorMessage } from "@/lib/utils";
import type { ApiResponse, AuthSessionData } from "@/types";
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
import {
  GoogleAuthButton,
  IS_GOOGLE_CONFIGURED,
} from "@/components/auth/GoogleAuthButton";

const signupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(80, "Full name must be under 80 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password is too long"),
  role: z.enum(["PLAYER", "OWNER"]),
});

type SignupFormValues = z.infer<typeof signupSchema>;

const ROLE_OPTIONS = [
  {
    value: "PLAYER",
    title: "Player",
    description: "Discover venues, pick hourly slots, and book instantly.",
    icon: UserIcon,
  },
  {
    value: "OWNER",
    title: "Turf Owner",
    description: "List your turfs, approve bookings, and track revenue.",
    icon: Building2,
  },
] as const;

export default function SignupPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [showPassword, setShowPassword] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    router.prefetch("/player/dashboard");
    router.prefetch("/owner/dashboard");
  }, [router]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "PLAYER",
    },
  });

  const selectedRole = useWatch({ control, name: "role" });

  const signupMutation = useMutation({
    mutationFn: async (values: SignupFormValues) => {
      const response = await axiosInstance.post<ApiResponse<AuthSessionData>>(
        "/auth/signup",
        values
      );
      return response.data;
    },
    onSuccess: (payload) => {
      if (!payload.data?.accessToken || !payload.data?.user) {
        toast.error("Account created, but session could not be started. Please log in.");
        window.location.replace("/login");
        return;
      }
      setIsRedirecting(true);
      queryClient.clear();
      setAuthSession(payload.data.accessToken, payload.data.user);
      toast.success(`Account created! Welcome to TurfSync, ${payload.data.user.name}.`);
      window.location.replace(getDashboardPathByRole(payload.data.user.role));
    },
    onError: (error: unknown) => {
      setIsRedirecting(false);
      toast.error(
        getErrorMessage(error, "Could not create your account. Please try again.")
      );
    },
  });

  const googleSignupMutation = useMutation({
    mutationFn: async (idToken: string) => {
      const response = await axiosInstance.post<ApiResponse<AuthSessionData>>(
        "/auth/google",
        { idToken }
      );
      return response.data;
    },
    onSuccess: (payload) => {
      if (!payload.data?.accessToken || !payload.data?.user) {
        toast.error("Google sign-up failed. Please try again.");
        return;
      }
      setIsRedirecting(true);
      queryClient.clear();
      setAuthSession(payload.data.accessToken, payload.data.user);
      toast.success(`Welcome to TurfSync, ${payload.data.user.name}!`);
      window.location.replace(getDashboardPathByRole(payload.data.user.role));
    },
    onError: (error: unknown) => {
      setIsRedirecting(false);
      toast.error(
        getErrorMessage(error, "Could not continue with Google right now.")
      );
    },
  });

  const isSubmitting =
    signupMutation.isPending || googleSignupMutation.isPending || isRedirecting;

  const onSubmit = (values: SignupFormValues): void => {
    signupMutation.mutate(values);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm lg:grid-cols-12">
          <div className="relative hidden flex-col justify-between bg-zinc-950 p-10 text-white lg:col-span-5 lg:flex">
            <div
              className="pointer-events-none absolute inset-0 opacity-15"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #a3e635 1px, transparent 1px), linear-gradient(to bottom, #a3e635 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="relative space-y-4">
              <span className="inline-flex items-center rounded-full border border-lime-400/40 bg-lime-400/15 px-3 py-1 text-xs font-semibold text-lime-300">
                Join TurfSync
              </span>
              <h1 className="text-3xl font-bold leading-tight tracking-tight">
                Start booking or listing sports turfs today.
              </h1>
              <p className="text-sm leading-relaxed text-stone-300">
                Create a free Player account to reserve matches in seconds, or
                register as a Turf Owner to manage schedules and BDT payouts.
              </p>
            </div>

            <ul className="relative space-y-2.5 border-t border-zinc-900 pt-6 text-sm text-stone-300">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-400" aria-hidden="true" />
                Live slot locking so the same hour is never double-booked
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-400" aria-hidden="true" />
                Instant confirmation and payment receipts in BDT (৳)
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-400" aria-hidden="true" />
                Simple schedule and revenue tracking for turf owners
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 lg:col-span-7">
            <Card className="border-0 shadow-none">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-2xl font-bold">
                  Create your account
                </CardTitle>
                <CardDescription>
                  Choose your role and complete the details below.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6 px-0 pb-0">
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-4"
                  noValidate
                >
                  <fieldset className="space-y-2">
                    <legend className="text-sm font-medium text-zinc-700">
                      Account Type
                    </legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {ROLE_OPTIONS.map((option) => {
                        const Icon = option.icon;
                        const isSelected = selectedRole === option.value;

                        return (
                          <label
                            key={option.value}
                            className={cn(
                              "relative flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors",
                              "focus-within:ring-2 focus-within:ring-lime-500 focus-within:ring-offset-1",
                              isSelected
                                ? "border-lime-500 bg-lime-50"
                                : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50",
                              signupMutation.isPending && "pointer-events-none opacity-60"
                            )}
                          >
                            <input
                              type="radio"
                              value={option.value}
                              disabled={signupMutation.isPending}
                              className="sr-only"
                              {...register("role")}
                            />
                            <span
                              className={cn(
                                "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                                isSelected
                                  ? "bg-lime-400 text-zinc-950"
                                  : "bg-stone-100 text-zinc-600"
                              )}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="space-y-0.5">
                              <span
                                className={cn(
                                  "block text-sm font-semibold",
                                  isSelected
                                    ? "text-lime-950"
                                    : "text-zinc-950"
                                )}
                              >
                                {option.title}
                              </span>
                              <span className="block text-xs leading-snug text-zinc-600">
                                {option.description}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.role?.message ? (
                      <p role="alert" className="text-xs font-medium text-rose-600">
                        {errors.role.message}
                      </p>
                    ) : null}
                  </fieldset>

                  <Input
                    label="Full Name"
                    type="text"
                    autoComplete="name"
                    placeholder="Rakibul Hasan"
                    leftIcon={<UserIcon className="h-4 w-4" />}
                    error={errors.name?.message}
                    disabled={signupMutation.isPending}
                    {...register("name")}
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    leftIcon={<Mail className="h-4 w-4" />}
                    error={errors.email?.message}
                    disabled={signupMutation.isPending}
                    {...register("email")}
                  />

                  <Input
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a password"
                    helperText="Must be at least 6 characters."
                    leftIcon={<Lock className="h-4 w-4" />}
                    error={errors.password?.message}
                    disabled={signupMutation.isPending}
                    rightElement={
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="rounded p-1 text-zinc-400 transition-colors hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 cursor-pointer"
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
                    isLoading={signupMutation.isPending || isRedirecting}
                    disabled={isSubmitting}
                  >
                    {isRedirecting ? "Opening dashboard..." : "Create Account"}
                  </Button>
                </form>

                {IS_GOOGLE_CONFIGURED ? (
                  <>
                    <div className="relative">
                      <div
                        className="absolute inset-0 flex items-center"
                        aria-hidden="true"
                      >
                        <div className="w-full border-t border-stone-200" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase tracking-wide">
                        <span className="bg-white px-3 font-medium text-zinc-500">
                          Or continue with
                        </span>
                      </div>
                    </div>

                    <GoogleAuthButton
                      text="continue_with"
                      disabled={isSubmitting}
                      onCredential={(idToken) =>
                        googleSignupMutation.mutate(idToken)
                      }
                    />
                  </>
                ) : null}

                <p className="text-center text-sm text-zinc-600">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-lime-700 hover:text-lime-700 hover:underline"
                  >
                    Log in
                  </Link>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
