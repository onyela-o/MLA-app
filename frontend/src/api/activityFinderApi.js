import { createAuthenticatedApi } from "./createAuthenticatedApi";
const activityFinderApi = createAuthenticatedApi("/activities");
export default activityFinderApi;
