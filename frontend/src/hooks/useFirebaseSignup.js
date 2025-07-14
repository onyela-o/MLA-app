import { useState } from "react";
import { createUserWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";

export function useFirebaseSignup() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const signup = async ({ email, password }) => {
    setLoading(true);
    setError(null);

    try {
      console.log("[Signup] Creating Firebase user...");
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      if (!auth.currentUser) {
        throw new Error("[Signup] User not found after authentication");
      }

      // Refresh the ID token to ensure we get the latest token after login/signup.
      // Avoids stale tokens and ensures backend gets a fresh, valid token.
      const idToken = await auth.currentUser?.getIdToken(true);
      console.log("[Signup] Firebase ID token acquired");

      console.log("[Signup] Calling backend to register user...");
      const api = createAuthenticatedApi("/auth");
      const response = await api.get("/me", {
        headers: {
          "X-User-Signup": "true",
        },
      });

      if (response.status === 200) {
        console.log("[Signup] Backend user registration confirmed.");
        return {
          token: idToken,
          email: userCredential.user.email,
        };
      } else {
        console.warn("[Signup] Unexpected backend response status:", response.status);
        await auth.signOut();
        return null;
      }
    } catch (err) {
      setError(err);
      console.error("[Signup] Error during signup process:", err);
      await auth.signOut();
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { signup, loading, error };
}
