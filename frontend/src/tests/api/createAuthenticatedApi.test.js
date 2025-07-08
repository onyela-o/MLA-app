import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { createAuthenticatedApi } from "../../api/createAuthenticatedApi";
import { auth } from "../../firebase";

jest.mock("../../firebase", () => ({
  auth: {
    currentUser: {
      getIdToken: jest.fn(),
    },
  },
}));

describe("createAuthenticatedApi", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("adds the Firebase token to the Authorization header", async () => {
    // Mocks the Firebase method getIdToken() to return "mock-token"
    // It simulates a logged-in user getting their token successfully
    auth.currentUser.getIdToken.mockResolvedValue("mock-token");

    // Creates an Axios instance with the real AuthenticatedApi
    const api = createAuthenticatedApi("/");

    // Mocked backend that intercepts API requests
    const mockBackend = new MockAdapter(api);
    mockBackend.onGet("/test-endpoint").reply((config) => {
      // Assert that the Authorization header contains the correct Bearer token
      expect(config.headers.Authorization).toBe("Bearer mock-token");
      return [200, { ok: true }];
    });

    // Make the GET request using the Axios client
    const response = await api.get("/test-endpoint");
    // Confirm that the response matches what we expected from the mock backend
    expect(response.data.ok).toBe(true);
  });
});
