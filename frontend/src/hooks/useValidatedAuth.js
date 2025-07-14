import { useState, useEffect } from "react";
import { auth } from "../firebase";
import { useAuthState } from "./useAuthState";
import { createAuthenticatedApi } from "../api/createAuthenticatedApi";

export const useValidatedAuth = () => {
  const { user, loading: authLoading } = useAuthState();
  const [validUser, setValidUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const validateBackendUser = async () => {
      if (!user) {
        setValidUser(null);
        setLoading(false);
        return;
      }

      try {
        const api = createAuthenticatedApi("/auth");
        const result = await api.get("/me");
        if (result.status === 200) {
          setValidUser(user);
        } else {
          await auth.signOut();
          setValidUser(null);
        }
      } catch (err) {
        await auth.signOut();
        setValidUser(null);
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) {
      validateBackendUser();
    }
  }, [authLoading, user]);

  return { user: validUser, loading };
};
