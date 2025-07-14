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
    }
  };

  return { login };
}
