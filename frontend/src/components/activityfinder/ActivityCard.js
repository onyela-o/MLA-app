import React from "react";

const ActivityCard = ({ activity }) => {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        background: "linear-gradient(to right, #d3b7f0, #f4cce3)",
        border: "1px solid rgba(190, 174, 224, 0.3)",
        borderRadius: "1rem",
        padding: "1.5rem",
        marginBottom: "1.5rem",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
        color: "#2d2d2d",
      }}
    >
      <h3
        style={{
          fontSize: "1.5rem",
          fontWeight: 600,
          marginBottom: "2rem",
        }}
      >
        {activity.title}
      </h3>
      <p>
        <strong>Category:</strong> {activity.category}
      </p>
      <p>
        <strong>Day:</strong> {activity.day?.join(", ")}
      </p>
      <p>
        <strong>Time:</strong> {activity.time}
      </p>
      <p>
        <strong>Location:</strong> {activity.location}
      </p>
      {activity.organisation && (
        <p>
          <strong>Organisation:</strong> {activity.organisation}
        </p>
      )}
      {activity.contact_email && (
        <p>
          <strong>Contact:</strong> {activity.contact_email}
        </p>
      )}
    </div>
  );
};

export default ActivityCard;
