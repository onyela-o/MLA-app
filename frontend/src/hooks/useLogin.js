import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export function useFirebaseLogin() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null);

  const login = async ({email, password}) => {
    setLoading(true);
    setError(null);
  

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await userCredential.user.getIdToken();

      return {
        token: idToken,
        email: userCredential.user.email,
      };
    } catch (err) {
      setError(err);
      console.error("Firebase login failed:", err);
      return null; // TODO returning null?
    } finally {
      setLoading(false)
    }
  };

  return {login, loading, error}
}