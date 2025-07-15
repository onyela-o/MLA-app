import { useEffect, useState } from "react";
import activityFinderApi from "../api/activityFinderApi";

export const useActivityData = () => {
  const [activities, setActivities] = useState([]);
  const [filters, setFilters] = useState({ category: "", day: "", query: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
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
      // Includes filters in the search URL object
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

  useEffect(() => {
    loadActivities();
  }, [filters, pagination.skip]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, skip: 0 }));
  };

  const handleNextPage = () => {
    if (pagination.skip + pagination.limit < pagination.total) {
      setPagination((prev) => ({ ...prev, skip: prev.skip + prev.limit }));
    }
  };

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
