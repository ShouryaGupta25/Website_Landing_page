import React from "react";
import Rightcard from "./Rightcard";
function rightcontain(props) {

  return (
    <div id='right' className="h-full p-6 w-2/3 flex flex-nowrap gap-10 overflow-x-auto  ">
    {props.users.map(function(elem, idx){
      return <Rightcard key={idx} id={idx}
       img={elem.img} tag={elem.tag} color={elem.color} />
    })}
    
    </div>
  );
}

export default rightcontain;
