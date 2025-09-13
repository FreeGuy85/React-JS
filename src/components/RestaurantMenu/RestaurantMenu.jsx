import { useParams } from "react-router-dom";
import useRestaurantMenu from "../../utils/useRestaurantMenu";
import RestaurantCategory from "../RestaurantCategory/RestaurantCategory";
import { useState } from "react";
const RestaurantMenu = () => {
  const { resId } = useParams();
  console.log(resId);
  const [showIdx, setShowIdx] = useState(null);

  const resInfo = useRestaurantMenu(resId);

  const { name, avgRatingString, costForTwoMessage, cuisines, areaName } =
    resInfo?.cards?.[2]?.card?.card?.info || {};
  const items =
    resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.[2]?.card
      ?.card?.itemCards || [];
  //console.log(items);
  console.log(resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards);
  //get all the categories list->
  const categories =
    resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (c) =>
        c.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );
  console.log(categories);

  return (
    <div className="menu text-center">
      <div className="res-info">
        <h1 className="font-bold my-3 text-xl">{name}</h1>
        <div className="rating-cost">
          <span className="rating">⭐{avgRatingString}</span>
          <span className="dot">•</span>
          <span className="cost ">{costForTwoMessage}</span>
        </div>

        <p className="cuisines underline text-orange-600">{cuisines?.join()}</p>

        <div className="details">
          <p>
            <strong>Outlet: </strong>
            {areaName}
          </p>
          <p>{resInfo?.cards?.[2]?.card?.card?.info?.sla?.slaString}</p>
        </div>
      </div>
      <h2>Menu</h2>
      {/* here ue make categories accordions */}
      {categories?.map((category, idx) => (
        <RestaurantCategory
          data={category?.card?.card}
          key={category?.card?.card?.title}
          showItems={idx == showIdx ? true : false}
          setShowIdx={() => {
            setShowIdx(idx === showIdx ? null : idx);
          }}
        />
      ))}
    </div>
  );
};
export default RestaurantMenu;
