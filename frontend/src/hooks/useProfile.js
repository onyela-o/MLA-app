import { useApiRequest } from "../hooks/useApiRequest";

export function useProfile(userId) {
  const getProfileRequest = useApiRequest(() => ({
    method: "get",
    url: `/profile/${userId}`,
  }));

  const saveProfileRequest = useApiRequest((profile) => ({
    method: "put",
    url: `/profile/`,
    data: { userId, ...profile },
  }));

  return {
    getProfile: getProfileRequest.request,
    saveProfile: saveProfileRequest.request,
    loading: getProfileRequest.loading || saveProfileRequest.loading,
    error: getProfileRequest.error || saveProfileRequest.error,
  };
}
