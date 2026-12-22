"use client";

import { useEffect, useRef, useState } from "react";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { toast } from "sonner";

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

export const IS_GOOGLE_CONFIGURED =
  GOOGLE_CLIENT_ID.trim().length > 0 &&
  GOOGLE_CLIENT_ID !== "your-google-oauth-client-id.apps.googleusercontent.com";

export interface GoogleAuthButtonProps {
  onCredential: (idToken: string) => void;
  disabled?: boolean;
  text?: "continue_with" | "signin_with" | "signup_with";
}

export function GoogleAuthButton({
  onCredential,
  disabled = false,
  text = "continue_with",
}: GoogleAuthButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [buttonWidth, setButtonWidth] = useState<number>(360);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    const updateWidth = (): void => {
      const measured = Math.floor(element.getBoundingClientRect().width);
      // Google Identity Services supports button widths between 200px and 400px.
      const clamped = Math.max(220, Math.min(400, measured));
      setButtonWidth((prev) => (prev === clamped ? prev : clamped));
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  if (!IS_GOOGLE_CONFIGURED) {
    return null;
  }

  const handleSuccess = (response: CredentialResponse): void => {
    if (!response.credential) {
      toast.error("Google did not return a valid sign-in token.");
      return;
    }
    onCredential(response.credential);
  };

  return (
    <div
      ref={containerRef}
      className={
        disabled
          ? "flex w-full justify-center pointer-events-none opacity-60"
          : "flex w-full justify-center"
      }
    >
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => {
          toast.error("Google sign-in was cancelled or failed.");
        }}
        theme="outline"
        size="large"
        shape="rectangular"
        text={text}
        width={String(buttonWidth)}
      />
    </div>
  );
}
