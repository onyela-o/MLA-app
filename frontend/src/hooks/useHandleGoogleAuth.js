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
        onSuccess(result.email);
      } else {
        setError?.("Google authentication failed");
      }
    } catch {
      setError?.("Google authentication failed");
    }
  };

  return handleGoogleAuth;
}
