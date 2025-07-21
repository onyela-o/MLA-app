import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";
import { reportError } from "../utils/reportError";

export function useGoogleLogin() {
  const login = async () => {
    const provider = new GoogleAuthProvider();
    const api = createAuthenticatedApi("/auth"); // create authenticated axios instance

    try {
      const result = await signInWithPopup(auth, provider);

      const idToken = await result.user.getIdToken(true);

      const response = await api.get("/me");
      if (response.status === 200) {
        return {
          token: idToken,
          email: result.user.email,
        };
      } else {
        reportError("Unexpected backend response during Google login", "google", {
          status: response.status,
        });
        await auth.signOut();
        return { error: "Your account isn't registered. Please sign-up first." };
      }
    } catch (err) {
      await auth.signOut();
      if (err.response?.status === 404) {
        reportError("Backend responded with 404 during Google login", "google", {
          status: err.response.status,
        });
        return { error: "Your account isn't registered. Please sign-up first." };
      } else {
        reportError(err, "google");
        return { error: "Google authentication failed" };
      }
    }
  };

  return { login };
}
