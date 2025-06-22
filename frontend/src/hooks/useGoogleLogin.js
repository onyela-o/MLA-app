import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase";
import api from "../api/api";

export function useGoogleLogin() {
  const login = async () => {
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();

      const isNewUser = result._tokenResponse?.isNewUser;
      console.log("Google user:", result.user.email, "| New user:", isNewUser);

      if (isNewUser) {
        await api.get("/me", {
          headers: {
            "X-User-Signup": "true",
          },
        });
      }

      return {
        token: idToken,
        email: result.user.email,
        isNewUser,
      };
    } catch (err) {
      console.error("Google sign-in failed:", err);
      return null;
    }
  };

  return { login };
}
