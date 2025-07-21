import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";
import { reportError } from "../utils/reportError";

export function useFirebaseLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async ({ email, password }) => {
    setLoading(true);
    setError(null);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      if (!auth.currentUser) {
        throw new Error("[Login] User not found after authentication");
      }

      // Refresh the ID token to ensure we get the latest token after login/signup.
      // Avoids stale tokens and ensures backend gets a fresh, valid token.
      const idToken = await auth.currentUser?.getIdToken(true);

      const api = createAuthenticatedApi("/auth");
      const response = await api.get("/me");

      if (response.status === 200) {
        return {
          token: idToken,
          email: userCredential.user.email,
        };
      } else {
        reportError("Unexpected backend status during login", "email", {
          status: response.status,
          email,
        });
        await auth.signOut();
        return null;
      }
    } catch (err) {
      if (err.response) {
        reportError("Backend responded with error status", "email", {
          status: err.response.status,
          email,
        });
      } else {
        reportError(err, "email", { email });
      }
      await auth.signOut();
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
