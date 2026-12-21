import React from "react";

const FooterContent = () => {
  return (
    <div className="container text-center">
      <div className="container-inner">
        <div className="row">
          <div className="">
            <p
              className="text-white"
              style={{
                margin: "0px auto 32px",
                textAlign: "center",
                fontWeight: 400,
                fontSize: 13,
                lineHeight: "150%",
                fonStFamily: "'Nunito Sans', sans-serif",
                color: "#888",
                opacity: "0.8",
                maxWidth: "750px",
              }}
            >
              Connect with people building the future of technology, exchange
              practical ideas, and leave with new perspectives for your work.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterContent;
