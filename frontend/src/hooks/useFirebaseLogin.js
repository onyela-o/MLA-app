import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";

export function useFirebaseLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async ({ email, password }) => {
    setLoading(true);
    setError(null);

    try {
      console.log("[Login] Signing in user with Firebase...");
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      if (!auth.currentUser) {
        throw new Error("[Login] User not found after authentication");
      }

      // Refresh the ID token to ensure we get the latest token after login/signup.
      // Avoids stale tokens and ensures backend gets a fresh, valid token.
      const idToken = await auth.currentUser?.getIdToken(true);
      console.log("[Login] Firebase ID token acquired");

      console.log("[Login] Calling backend to validate token...");
      const api = createAuthenticatedApi("/auth");
      const response = await api.get("/me");

      if (response.status === 200) {
        console.log("[Login] Backend login confirmed.");
        return {
          token: idToken,
          email: userCredential.user.email,
        };
      } else {
        console.warn("[Login] Unexpected backend status during login:", response.status);
        await auth.signOut();
        return null;
      }
    } catch (err) {
      if (err.response) {
        console.warn("[GoogleLogin] Backend responded with error status:", err.response.status);
      } else {
        console.error("[GoogleLogin] Error:", err.message);
      }
      await auth.signOut();
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
