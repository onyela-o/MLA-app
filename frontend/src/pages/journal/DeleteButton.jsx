import React from "react";
const onDelete = (id) => {
  // Logic to delete the entry
  console.log("Entry deleted");
};

const DeleteButton = ({ onDelete }) => {
  return (
    <button
      onClick={onDelete}
      style={{
        backgroundColor: "red",
        color: "white",
        border: "none",
        padding: "10px",
        cursor: "pointer",
      }}
    >
      Delete Entry
    </button>
  );
};
export default DeleteButton;
