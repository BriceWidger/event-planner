import React from "react";
import ScheduleInfo from "./ScheduleInfo";
import { Container } from "react-bootstrap";
import "./Schedule.css";

const Schedule = () => {
  return (
    <Container
      className="schedule-container-outer px-0"
      style={{
        paddingTop: "70px",
        paddingBottom: "84px",
        maxWidth: "1140px",
      }}
    >
      <div
        id="schedule-container-middle"
        className="schedule-container d-flex justify-content-center align-items-center mx-auto"
        style={{
          fontFamily: "'Unna', serif",
          padding: "0 15px",
        }}
      >
        <div
          className="schedule-content"
          style={{
            overflowY: "auto",
            maxWidth: "1140px",
            margin: "0 auto",
          }}
        >
          <h1
            className="col-12"
            style={{
              fontSize: "52px",
              marginBottom: "30px",
              paddingLeft: "12px",
              paddingRight: "12px",
              "@media (min-width: 768px)": {
                fontSize: "64px",
              },
            }}
          >
            Schedule
          </h1>
          <ScheduleInfo
            time="| &nbsp;&nbsp; 8:00 am"
            title="Coffee and Conversation"
            description="Grab coffee, meet fellow attendees, and compare notes on the technology challenges you're tackling this year."
            style={{ width: "100%" }}
          />
          <ScheduleInfo
            time="| &nbsp;&nbsp; 9:00 am"
            title="Welcome"
            description="Opening remarks introduce the day's program, event details, and ways to connect with the community."
            style={{ width: "100%" }}
          />
          <ScheduleInfo
            time="| &nbsp;&nbsp; 9:30 am"
            title="Keynote: Understanding System Complexity "
            description="Explore practical ways to understand complex systems, improve observability, and respond to incidents with confidence."
            style={{ width: "100%" }}
          />
        </div>
      </div>
    </Container>
  );
};

export default Schedule;
