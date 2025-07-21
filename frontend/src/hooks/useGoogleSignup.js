import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";
import { reportError } from "../utils/reportError";

export function useGoogleSignup() {
  const signup = async () => {
    const provider = new GoogleAuthProvider();
    const api = createAuthenticatedApi("/auth");

    try {
      const result = await signInWithPopup(auth, provider);

      const idToken = await result.user.getIdToken(true);

      const response = await api.get("/me", {
        headers: { "X-User-Signup": "true" },
      });

      if (response.status === 200) {
        return {
          token: idToken,
          email: result.user.email,
        };
      } else {
        reportError("Unexpected backend response during Google signup", "google", {
          status: response.status,
        });
        await auth.signOut();
        return { error: "Failed to register your account. Please try again." };
      }
    } catch (err) {
      reportError(err, "google");
      await auth.signOut();
      return { error: "Google sign-up failed. Please try again." };
    }
  };

  return { signup };
}
