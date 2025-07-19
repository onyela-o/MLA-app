import { useEffect, useState } from "react";
import activityFinderApi from "../api/activityFinderApi";

/**
 * Custom React hook for loading activity data with filters and pagination.
 *
 * - Fetches data from the activityFinder API
 * - Supports filters (category, day, query) and paginated results
 * - Manages loading and error states
 *
 * Returns useful values and handlers for use in UI components.
 */
export const useActivityData = () => {
  const [activities, setActivities] = useState([]);
  const [filters, setFilters] = useState({ category: "", day: "", query: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Pagination state: skip = offset, limit = items per page, total = total results from API
  const [pagination, setPagination] = useState({
    skip: 0,
    limit: 10,
    total: 0,
  });

  const api = activityFinderApi;

  const loadActivities = async () => {
    setLoading(true);
    setError("");
    try {
      // Send filters and pagination info to the API:
      // - 'skip' tells the server how many items to skip (e.g. 10 for page 2)
      // - 'limit' tells how many items to return (e.g. 10 per page)
      const params = { ...filters, skip: pagination.skip, limit: pagination.limit };
      const response = await api.get("/", { params });
      const data = response.data;
      setActivities(data.items || []);
      // Pagination values are the same as before but the total value is updated by the fetched data
      setPagination((prev) => ({ ...prev, total: data.total }));
    } catch (err) {
      setError(err.message || "Failed to load activities");
    } finally {
      setLoading(false);
    }
  };

  // Fetches data whenever filters or page changes
  useEffect(() => {
    loadActivities();
  }, [filters, pagination.skip]);

  // Updates filters and resets pagination to first page
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, skip: 0 }));
  };

  // Each time the user selects next page, skip is increased by 10
  const handleNextPage = () => {
    if (pagination.skip + pagination.limit < pagination.total) {
      setPagination((prev) => ({ ...prev, skip: prev.skip + prev.limit }));
    }
  };

  // Each time the user selects next page, skip is decreased by 10
  const handlePreviousPage = () => {
    if (pagination.skip > 0) {
      setPagination((prev) => ({ ...prev, skip: prev.skip - prev.limit }));
    }
  };

  return {
    activities,
    filters,
    loading,
    error,
    pagination,
    handleFilterChange,
    handleNextPage,
    handlePreviousPage,
  };
};
