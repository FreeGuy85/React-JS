import { useState } from "react";

const User=({name,address,handel})=>{
  const[cnt,setCnt]=useState(0);
  return(
    <div className="user-card bg-orange-200 p-3">
      <h3>Count:{cnt}</h3>
      <button onClick={()=>{
         setCnt((prev)=>prev+1)
         setCnt((prev)=>prev+1)
         
      }}
      className=" bg-blue-500 text-white mb-2 px-3 py-1 rounded-lg hover:bg-blue-600 focus:outline-none"
      >Increase</button>
      <h2>Name:{name}</h2>
       <h3>Location:{address}</h3>
       <h4>Contact:{handel}</h4>
    </div>
  );
}
export default User;