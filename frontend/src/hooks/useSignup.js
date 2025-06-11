import { useApiRequest } from "./useApiRequest";

export function useSignup() {
  const {
    request: signup,
    loading,
    error,
  } = useApiRequest((formData) => ({
    method: "post",
    url: "/auth/signup",
    data: formData,
  }));

  return { signup, loading, error };
}
