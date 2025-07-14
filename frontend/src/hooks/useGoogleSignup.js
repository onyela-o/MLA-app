import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";

export function useGoogleSignup() {
  const signup = async () => {
    const provider = new GoogleAuthProvider();
    const api = createAuthenticatedApi("/auth");

    try {
      console.log("[GoogleSignup] Starting sign-in with popup...");
      const result = await signInWithPopup(auth, provider);

      const idToken = await result.user.getIdToken(true);
      console.log("[GoogleSignup] Firebase ID token acquired");

      console.log("[GoogleSignup] Calling backend for user registration...");
      const response = await api.get("/me", {
        headers: { "X-User-Signup": "true" },
      });

      if (response.status === 200) {
        console.log("[GoogleSignup] Backend user registration confirmed");
        return {
          token: idToken,
          email: result.user.email,
        };
      } else {
        console.warn("[GoogleSignup] Unexpected backend response status:", response.status);
        await auth.signOut();
        return null;
      }
    } catch (err) {
      console.error("[GoogleSignup] Error:", err);
      await auth.signOut();
      return null;
    }
  };

  return { signup };
}
