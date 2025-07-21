import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";

export function useGoogleLogin() {
  const login = async () => {
    const provider = new GoogleAuthProvider();
    const api = createAuthenticatedApi("/auth"); // create authenticated axios instance

    try {
      console.log("[GoogleLogin] Starting sign-in with popup...");
      const result = await signInWithPopup(auth, provider);

      const idToken = await result.user.getIdToken(true);
      console.log("[GoogleLogin] Firebase ID token acquired");

      const response = await api.get("/me");
      if (response.status === 200) {
        console.log("[GoogleLogin] Backend login confirmed");
        return {
          token: idToken,
          email: result.user.email,
        };
      } else {
        console.warn("[GoogleLogin] Unexpected backend response status:", response.status);
        await auth.signOut();
        return { error: "Your account isn't registered. Please sign-up first." };
      }
    } catch (err) {
      await auth.signOut();
      if (err.response?.status === 404) {
        console.warn("[GoogleLogin] Backend responded with error status:", err.response.status);
        return { error: "Your account isn't registered. Please sign-up first." };
      } else {
        console.error("[GoogleLogin] Error:", err.message);
        return { error: "Google authentication failed" };
      }
    }
  };

  return { login };
}
