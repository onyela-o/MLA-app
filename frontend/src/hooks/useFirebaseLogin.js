import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";
import { useAuth } from "../context/AuthContext";

export function useFirebaseLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { setUser } = useAuth(); 

  const login = async ({ email, password }) => {
    setLoading(true);
    setError(null);

    try {
      console.log("[Login] Signing in user with Firebase...");
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      if (!auth.currentUser) {
        throw new Error("[Login] User not found after authentication");
      }

      const idToken = await auth.currentUser.getIdToken(true);
      console.log("[Login] Firebase ID token acquired");

      console.log("[Login] Calling backend to validate token...");
      const api = createAuthenticatedApi("/auth");
      const response = await api.get("/me");

      if (response.status === 200) {
        setUser(response.data); 
        console.log("[Login] Backend login confirmed.");
        return {
          token: idToken,
          email: userCredential.user.email,
        };
      } else {
        console.warn("[Login] Unexpected backend status during login:", response.status);
        await auth.signOut();
        setUser(null); 
        return null;
      }
    } catch (err) {
      console.error("[Login] Error:", err?.message || err);
      await auth.signOut();
      setUser(null);
      setError("Login failed. Please check your credentials.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}