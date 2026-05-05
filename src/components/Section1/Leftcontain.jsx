import React from "react";
import { ArrowUpRight } from "lucide-react";
import Herotext from "./herotext";
import Arrow from "./Arrow";
function Leftcontain() {
  return <div className=" h-full flex flex-col justify-between w-1/3 ">
    <Herotext />
    <Arrow />
    
  </div>;
}

export default Leftcontain;
