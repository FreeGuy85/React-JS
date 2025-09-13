import { useEffect, useState } from "react";

const useOnlineStatus=()=>{
const[onlineStatus,setOnlieStatus]=useState(true);

useEffect(()=>{
   window.addEventListener('online',()=>{
       setOnlieStatus(true);
   })
    window.addEventListener('offline',()=>{
       setOnlieStatus(false);
   })
},[])

  return onlineStatus
}
export default useOnlineStatus;