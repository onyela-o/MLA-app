import { createAuthenticatedApi } from "./createAuthenticatedApi";
const activityTrackingApi = createAuthenticatedApi("/exercises");
export default activityTrackingApi;
