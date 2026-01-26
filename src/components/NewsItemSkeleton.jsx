import React from "react";

export default function NewsItemSkeleton() {
  return (
    <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-12">
      <div className="card">
        {/* Image skeleton */}
        <div
          className="bg-secondary placeholder-glow"
          style={{ height: "150px", width: "100%" }}
        ></div>

        <div className="card-body">
          {/* Title skeleton */}
          <h5 className="card-title placeholder-glow">
            <span className="placeholder col-10"></span>
          </h5>

          {/* Source + Date skeleton */}
          <div className="d-flex justify-content-between placeholder-glow">
            <span className="placeholder col-5"></span>
            <span className="placeholder col-4"></span>
          </div>

          {/* Description skeleton */}
          <p className="card-text placeholder-glow mt-2">
            <span className="placeholder col-12"></span>
            <span className="placeholder col-10"></span>
            <span className="placeholder col-8"></span>
          </p>

          {/* Button skeleton */}
          <div className="placeholder-glow">
            <span
              className="placeholder col-12"
              style={{ height: "38px", display: "block", borderRadius: "5px" }}
            ></span>
          </div>
        </div>
      </div>
    </div>
  );
}
