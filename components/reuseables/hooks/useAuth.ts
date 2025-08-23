import { useClerk, useSignIn, useSignUp } from "@clerk/clerk-expo";
import { useState } from "react";
import { showToast } from "../request";

type AuthHook = {
  signUpUser: (
    email: string,
    password: string,
    confirmPassword: string,
    router: any
  ) => Promise<void>;
  signInUser: (email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  loading: boolean;
  errorMessage: string | null;
};

export const useAuth = (): AuthHook => {
  const { setActive, signOut } = useClerk();
  const { signIn, isLoaded: signInLoaded } = useSignIn();
  const { signUp, isLoaded: signUpLoaded } = useSignUp();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // 👉 Sign up
  const signUpUser = async (
    email: string,
    password: string,
    confirmPassword: string,
    router: any
  ) => {
    if (password !== confirmPassword) {
      showToast("error", "Passwords do not match");
      setErrorMessage("Passwords do not match");
      return;
    }
    if (!signUpLoaded) return;
    setErrorMessage(null);
    setLoading(true);

    try {
      setLoading(true);
      setErrorMessage("");
      await signUp!.create({
        emailAddress: email,
        password: password,
      });
      await signUp!.prepareEmailAddressVerification({ strategy: "email_code" });
      showToast("success");
      router.push({
        pathname: "/verify/[email]",
        params: { email: email },
      });
    } catch (error: any) {
      console.error("Error during sign up:", error[0].Error);
      showToast("error", error[0].Error || "sign up failed");
    } finally {
      setLoading(false);
    }
  };

  // 👉 Sign in
  const signInUser = async (email: string, password: string) => {
    if (!signInLoaded) return;
    setErrorMessage(null);
    setLoading(true);

    try {
      const attempt = await signIn.create({
        identifier: email,
        password,
      });

      if (attempt.status === "complete") {
        showToast("success");
        await setActive({ session: attempt.createdSessionId });
        console.log("✅ Logged in successfully");
      } else {
        console.log("⚠️ More steps required:", attempt);
      }
    } catch (err: any) {
      console.error("Login error:", err);
      setErrorMessage(err.errors?.[0]?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // 👉 Sign out
  const signOutUser = async () => {
    try {
      await signOut();
      console.log("👋 Signed out");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return {
    signUpUser,
    signInUser,
    signOutUser,
    loading,
    errorMessage,
  };
};
