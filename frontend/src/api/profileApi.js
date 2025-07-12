import { createAuthenticatedApi } from "./createAuthenticatedApi";
const profileApi = createAuthenticatedApi("/profile");
export default profileApi;
