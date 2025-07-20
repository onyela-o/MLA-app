import { useApiRequest } from "../hooks/useApiRequest";
import { useAuth } from "../context/AuthContext";

export function useProfile() {
  const { user } = useAuth();

  const getProfileRequest = useApiRequest(() => ({
    method: "get",
    url: `/profile/${user.id}`,
  }));

  const saveProfileRequest = useApiRequest((profile) => ({
    method: "put",
    url: `/profile/${user.id}`,
    data: profile,
  }));

  if (!user?.id) {
    return {
      getProfile: async () => {},
      saveProfile: async () => {},
      loading: false,
      error: "User not available",
    };
  }

  return {
    getProfile: getProfileRequest.request,
    saveProfile: saveProfileRequest.request,
    loading: getProfileRequest.loading || saveProfileRequest.loading,
    error: getProfileRequest.error || saveProfileRequest.error,
  };
}
