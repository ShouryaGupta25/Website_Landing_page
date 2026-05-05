import React from "react";
import Navbar from "./navbar";
import Page1contain from "./page1contain";

function Section1(props) {
  console.log(props.users);
  
  return <div className="h-screen w-full bg-white">
    <Navbar/>
    <Page1contain users={props.users} />
  </div>;
}

export default Section1;
