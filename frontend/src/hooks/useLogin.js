import { useApiRequest } from "./useApiRequest";

export function useLogin() {
  const {
    request: login,
    loading,
    error,
  } = useApiRequest(({ username, password }) => ({
    method: "post",
    url: "/auth/login",
    data: { username, password },
  }));

  return { login, loading, error };
}
