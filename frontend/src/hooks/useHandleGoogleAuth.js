import { useGoogleLogin } from "./useGoogleLogin";
import { useGoogleSignup } from "./useGoogleSignup";

export function useHandleGoogleAuth({ mode = "login", onSuccess, setError }) {
  const { login } = useGoogleLogin();
  const { signup } = useGoogleSignup();

  const handleGoogleAuth = async () => {
    setError?.("");

    try {
      const result = mode === "signup" ? await signup() : await login();

      if (result?.email) {
        return result;
      } else {
        setError?.(result?.error || "Google authentication failed");
        return null;
      }
    } catch {
      setError?.("Google authentication failed");
      return null;
    }
  };

  return handleGoogleAuth;
}
