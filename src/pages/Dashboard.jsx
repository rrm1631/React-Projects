import React from "react";
import LandingPage from "../components/LandingPage";

function Dashboard() {
  const username = localStorage.getItem("username");

  return <LandingPage username={username}/>;
}

export default Dashboard;
