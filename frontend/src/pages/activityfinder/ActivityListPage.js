import React, { useEffect, useState } from "react";
import ActivityCard from "../../components/activityfinder/ActivityCard";
import ActivityFilters from "../../components/activityfinder/ActivityFilters";
import PaginationControls from "../../components/activityfinder/PaginationControls";

// TODO split functionality
const fetchActivitiesfromAPI = async (params) => {
  params._ = Date.now();
  const queryString = new URLSearchParams(params).toString();

  console.log("Fetching activities with: ", queryString);
  const response = await fetch(`/activities/?${queryString}`);

  if (!response.ok) {
    throw new Error("Could not obtain response from API");
  }
  const data = await response.json();
  console.log("Fetched data:", data);
  return data;
};
const ActivityListPage = () => {
  const [activities, setActivities] = useState([]);
  const [filters, setFilters] = useState({ category: "", day: "", query: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pagination, setPagination] = useState({
    skip: 0,
    limit: 10,
    total: 0,
  });

  const fetchActivities = async () => {
    setLoading(true);
    setError("");
    try {
      // Includes filters in the search URL object
      const params = {
        ...filters,
        skip: pagination.skip,
        limit: pagination.limit,
      };
      const data = await fetchActivitiesfromAPI(params);
      setActivities(data.items || []);
      // skip and limit is unchanged, total is updated with the total amount of activities
      setPagination((prev) => ({ ...prev, total: data.total }));
    } catch (err) {
      console.error("Fetch failed:", err);
      setError(err.message || "Failed to load activities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, [filters, pagination.skip]); // Fetch when filters or page changes

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, skip: 0 })); // Reset to first page on filter change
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

  return (
    <div className="activity-page-container">
      <h1>Find Activities</h1>

      {/* Filter Section */}
      <section style={{ marginBottom: "1rem" }}>
        <ActivityFilters filters={filters} onChange={handleFilterChange} />
      </section>

      {/* Loading / Error States */}
      <section>
        {loading && <p>Loading activities...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </section>

      {/* Activities List */}
      <section>
        {activities.length > 0
          ? activities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))
          : !loading && <p>No activities found. Try adjusting your filters.</p>}
      </section>

      <PaginationControls
        skip={pagination.skip}
        limit={pagination.limit}
        total={pagination.total}
        onPrevious={handlePreviousPage}
        onNext={handleNextPage}
      />
    </div>
  );
};

export default ActivityListPage;
