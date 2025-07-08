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
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      const idToken = await auth.currentUser?.getIdToken(true);
      console.log("ID Token acquired:", idToken.slice(0, 20) + "...");

      await createAuthenticatedApi.get("/me", {
        headers: {
          "X-User-Signup": "true",
        },
      });

      return {
        token: idToken,
        email: userCredential.user.email,
      };
    } catch (err) {
      setError(err);
      console.error("Firebase signup failed:", err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { signup, loading, error };
}
