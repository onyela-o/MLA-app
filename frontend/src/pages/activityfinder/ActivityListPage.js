import React, { useEffect } from "react";
import { useActivityData } from "../../hooks/useActivityData";
import ActivityCard from "../../components/activityfinder/ActivityCard";
import ActivityFilters from "../../components/activityfinder/ActivityFilters";
import PaginationControls from "../../components/activityfinder/PaginationControls";

const ActivityListPage = () => {
  const {
    activities,
    filters,
    loading,
    error,
    pagination,
    handleFilterChange,
    handleNextPage,
    handlePreviousPage,
  } = useActivityData();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pagination.skip]);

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
          ? activities.map((activity) => <ActivityCard key={activity.id} activity={activity} />)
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
