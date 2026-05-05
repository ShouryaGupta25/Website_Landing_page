import React from "react";
import { MoveRight } from "lucide-react";
import RightCardContent from "./RightCardContent";
function Rightcard(props) {
  return (
    <div className="h-full w-80 overflow-hidden relative rounded-3xl shrink-0 ">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt="Img"
      />
      <RightCardContent id={props.id} tag={props.tag} color={props.color} />
      
      
    </div>
  );
}

export default Rightcard;
