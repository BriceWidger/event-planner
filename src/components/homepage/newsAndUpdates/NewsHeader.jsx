// NewsHeader.js
import React from "react";

const NewsHeader = () => {
  return (
    <div className="row text-center">
      <div className="title-paragragh col-md-8 offset-md-2">
        <h2
          style={{
            fontSize: "52px",
            fontFamily: "'Unna', serif",
            fontWeight: 400,
            margin: 0,
            lineHeight: "110%",
          }}
          className="mb-4"
        >
          News & Updates
        </h2>
        <p
          style={{
            color: "#888",
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "150%",
            fontFamily: "'Nunito Sans', sans-serif",
            textAlign: "center",
          }}
          className="mb-5"
        >
          <span
            style={{
              color: "#888",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "150%",
              fontFamily: "'Nunito Sans', sans-serif",
              textAlign: "center",
            }}
          >
            Find event announcements, program updates, and ways to take part
            before conference day.
          </span>
        </p>
      </div>
    </div>
  );
};

export default NewsHeader;
