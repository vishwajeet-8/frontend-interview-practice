import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/header";

const AppLayput = () => {
  return (
    <div className="header">
      <Header />
      <Outlet />
    </div>
  );
};

export default AppLayput;
