import { useState } from "react";
import resList from "../../utils/mockdata";
// utils/useFiltered.js
import { useState } from "react";

export function useFiltered() {
  const [list, setList] = useState(resList);

  

  const filterTopRated = () => {
    const filtered = list.filter((res) => res.info.avgRating > 4.2);
    setList(filtered);
  };
  const setResoflist=(data)=>{
       setList(data);
  }
  

  return { list, filterTopRated,setResoflist };
}
