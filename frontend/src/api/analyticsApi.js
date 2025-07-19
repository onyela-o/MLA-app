import { createAuthenticatedApi } from "./createAuthenticatedApi";
const analyticsApi = createAuthenticatedApi("/stats");
export default analyticsApi;
