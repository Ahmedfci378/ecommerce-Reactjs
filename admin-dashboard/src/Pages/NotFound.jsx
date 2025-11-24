import React from "react";

function NotFound() {
  return (
    <div
      className="container mt-5  "
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1 className="text-center text-danger"> 404 Not Found</h1>
    </div>
  );
}

export default NotFound;
