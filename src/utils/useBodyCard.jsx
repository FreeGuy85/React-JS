import { useEffect, useState } from "react";
import { swiggy_api } from "./constants";

const useBodyCard = () => {
  const [resList, setResList] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const data = await fetch(swiggy_api);
    const json = await data.json();
    setResList(
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };

  return resList;
};
export default useBodyCard;
