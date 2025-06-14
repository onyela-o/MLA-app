import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export function useFirebaseSignup(){
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const signup = async ({ email, password }) => {
    setLoading(true);
    setError(null);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const idToken = await userCredential.user.getIdToken();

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