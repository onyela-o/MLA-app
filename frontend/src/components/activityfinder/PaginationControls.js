import React from "react";

const PaginationControls = ({ skip, limit, total, onNext, onPrevious }) => {
  const atStart = skip === 0;
  const atEnd = skip + limit >= total;

  return (
    <section style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
      <button
        onClick={onPrevious}
        disabled={atStart}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: "0.5rem",
          border: "none",
          backgroundColor: atStart ? "#e0ddee" : "#c8b7e2",
          color: atStart ? "#888" : "#2d004d",
          fontWeight: 500,
          cursor: atStart ? "not-allowed" : "pointer",
          transition: "all 0.2s ease-in-out",
        }}
      >
        Previous
      </button>

      <span style={{ fontWeight: 500 }}>
        Showing {skip + 1}–{Math.min(skip + limit, total)} of {total}
      </span>

      <button
        onClick={onNext}
        disabled={atEnd}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: "0.5rem",
          border: "none",
          backgroundColor: atEnd ? "#e0ddee" : "#c8b7e2",
          color: atEnd ? "#888" : "#2d004d",
          fontWeight: 500,
          cursor: atEnd ? "not-allowed" : "pointer",
          transition: "all 0.2s ease-in-out",
        }}
      >
        Next
      </button>
    </section>
  );
};

export default PaginationControls;
