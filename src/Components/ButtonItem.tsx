import React from "react";

export default function ButtonItem() {
  return (
    <>
      <div>
        <button className="btn">
          <i className="bi bi-pencil-fill text-warning"></i>
        </button>
        <button className="btn">
          <i className="bi bi-trash-fill text-danger"></i>
        </button>
      </div>
    </>
  );
}
