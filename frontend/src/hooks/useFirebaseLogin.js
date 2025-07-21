import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export function useFirebaseLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async ({ email, password }) => {
    setLoading(true);
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email, password);

      if (!auth.currentUser) {
        throw new Error("[Login] User not found after authentication");
      }

      const idToken = await auth.currentUser?.getIdToken(true);
      return {
        token: idToken,
        email: auth.currentUser.email,
      };
    } catch (err) {
      await auth.signOut();
      setError("Login failed. Please check your credentials.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
