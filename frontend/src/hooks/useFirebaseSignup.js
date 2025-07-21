import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";
import { reportError } from "../utils/reportError";

export function useFirebaseSignup() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const signup = async ({ email, password }) => {
    setLoading(true);
    setError(null);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      if (!auth.currentUser) {
        throw new Error("[Signup] User not found after authentication");
      }

      // Refresh the ID token to ensure we get the latest token after login/signup.
      // Avoids stale tokens and ensures backend gets a fresh, valid token.
      const idToken = await auth.currentUser?.getIdToken(true);

      const api = createAuthenticatedApi("/auth");
      const response = await api.get("/me", {
        headers: {
          "X-User-Signup": "true",
        },
      });

      if (response.status === 200) {
        return {
          token: idToken,
          email: userCredential.user.email,
        };
      } else {
        reportError("Unexpected backend response during signup", "email", {
          status: response.status,
          email,
        });
        await auth.signOut();
        return null;
      }
    } catch (err) {
      setError(err);
      reportError("Error during signup process", "email", { email });
      await auth.signOut();
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { signup, loading, error };
}
