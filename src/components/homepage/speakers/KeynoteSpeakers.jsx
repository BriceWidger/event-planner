import React from "react";
import SpeakerInfo from "./SpeakerInfo";

const KeynoteSpeakers = () => (
  <section
    id="keynote-container-main"
    className="container-fluid d-flex align-items-center"
    style={{ paddingTop: "70px", paddingBottom: "84px", maxWidth: "1140px" }}
  >
    <div className="container-fluid p-0 m-0">
      <div className="w-100 d-flex justify-content-center">
        <div
          className="col-md-8 col-lg-6"
          style={{ width: "100%", textAlign: "center" }}
        >
          <div
            className="keynote-title-container"
            style={{
              maxWidth: "760px",
              margin: "0 auto",
              padding: "0 15px",
              wordBreak: "break-word",
            }}
          >
            <h1
              className="keynote-title display-4"
              style={{
                fontSize: "52px",
                fontFamily: "'Unna', serif",
                fontWeight: 400,
                marginBottom: "16px",
                lineHeight: "110%",
              }}
            >
              Keynote Speakers
            </h1>
            <p
              className="keynote-subtitle"
              style={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "150%",
                fontFamily: "'Nunito Sans', sans-serif",
                color: "#888",
                marginBottom: "70px",
              }}
            >
              Hear from technology leaders sharing practical ideas on building
              better products, stronger teams, and more resilient systems.
            </p>
          </div>
        </div>
      </div>
      <section className="row mx-0 justify-content-center">
        <div className="col-md-6 col-lg-3">
          <SpeakerInfo
            imageSrc="https://res.cloudinary.com/eventcreate/image/upload/v1575749661/themes/theme%20assets/speaker2_swuare_n9wd9s.jpg"
            name="Yvonne Butler"
            role="VP of Engineering, CloudScale"
            info="Yvonne leads platform engineering teams building reliable, secure cloud systems and helps organizations make infrastructure a lasting advantage."
          />
        </div>
        <div className="col-md-6 col-lg-3">
          <SpeakerInfo
            imageSrc="https://res.cloudinary.com/eventcreate/image/upload/v1575749662/themes/theme%20assets/speaker1_square_wn3ik5.jpg"
            name="Larry Coleman"
            role="Chief Product Officer, Northstar Labs"
            info="Larry shapes AI-powered collaboration products, with a focus on useful workflows and responsible, accessible design."
          />
        </div>
        <div className="col-md-6 col-lg-3">
          <SpeakerInfo
            imageSrc="https://res.cloudinary.com/eventcreate/image/upload/v1575749661/themes/theme%20assets/speaker3_swuare_ofjsvm.jpg"
            name="Albert Dean"
            role="Founder and CEO, SignalForge"
            info="Albert founded SignalForge to help engineering teams understand production systems through clear observability and practical AI-assisted diagnostics."
          />
        </div>
        <div className="col-md-6 col-lg-3">
          <SpeakerInfo
            imageSrc="https://res.cloudinary.com/eventcreate/image/upload/v1575750521/themes/theme%20assets/speaker4_swuare_zxjryd.jpg"
            name="Kurt Young"
            role="CFO, Brightpath Technologies"
            info="Kurt guides finance and operations at Brightpath, helping high-growth software companies build sustainable business models."
          />
        </div>
      </section>
      <div className="speaker-invitation-container container-fluid p-0 m-0">
        <div className="row mx-0 justify-content-center">
          <div
            className="col-md-8 col-lg-6 mx-auto text-center"
            style={{
              padding: "0 20px",
              marginTop: "64px",
              width: "100%",
            }}
          >
            <strong>Interested in speaking at the event?</strong>
            <p className="text-break">
              Have a practical idea, a hard-won lesson, or a fresh perspective
              to share? We welcome speaker proposals from across the technology
              community.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default KeynoteSpeakers;
