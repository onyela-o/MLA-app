import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import api from "../api/api";

export function useFirebaseSignup(){
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const signup = async ({ email, password }) => {
    setLoading(true);
    setError(null);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const idToken = await userCredential.user.getIdToken();
      console.log("Token at signup:", idToken);

      // Trigger backend user creation
      await api.get("/auth/me", {
        headers: {
          "X-User-Signup": "true",
        },
      });

      return {
        token: idToken,
        email: userCredential.user.email,
      };
    } catch (err){
      setError(err);
      console.error("Firebase signup failed:", err)
      return null;
    } finally {
      setLoading(false)
    }
  };

  return { signup, loading, error };
}