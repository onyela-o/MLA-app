import { renderHook } from "@testing-library/react";
import { useActivityData } from "../../hooks/useActivityData";
import activityFinderApi from "../../api/activityFinderApi";
import { waitFor } from "@testing-library/react";

jest.mock("../../api/activityFinderApi", () => ({
  get: jest.fn(),
}));

describe("useActivityData", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("fetches activities and sets loading state", async () => {
    const mockData = {
      data: {
        items: [{ id: 1, title: "Yoga Class" }],
        total: 1,
      },
    };

    activityFinderApi.get.mockResolvedValueOnce(mockData);

    const { result } = renderHook(() => useActivityData());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.activities).toEqual(mockData.data.items);
    expect(result.current.pagination.total).toBe(1);
    expect(result.current.error).toBe("");
  });

  it("sets error when API call fails", async () => {
    const errorMessage = "Network Error";

    activityFinderApi.get.mockRejectedValueOnce(new Error(errorMessage));

    const { result } = renderHook(() => useActivityData());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.activities).toEqual([]);
    expect(result.current.error).toBe(errorMessage);
  });
  it("handles empty API response", async () => {
    const mockData = {
      data: {
        items: [],
        total: 0,
      },
    };

    activityFinderApi.get.mockResolvedValueOnce(mockData);

    const { result } = renderHook(() => useActivityData());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.activities).toEqual([]);
    expect(result.current.pagination.total).toBe(0);
    expect(result.current.error).toBe("");
  });
});
