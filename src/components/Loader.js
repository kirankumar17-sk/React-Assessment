import React from "react";
import "./Loader.css";

function Loader() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner"></div>
    </div>
  );
}

export default Loader;
