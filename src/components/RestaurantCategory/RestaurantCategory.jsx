import { useState } from "react";
import ItemList from "../ItemList/ItemList";

const RestaurantCategory = ({ data, showItems, setShowIdx }) => {
  //console.log(data);f
  //const[showItems,setShowItems]=useState(false);

  return (
    <div>
      {/*Accordion header */}
      <div className="w-6/12 mx-auto my-4 p-2  shadow-lg rounded-md ">
        <div
          className="flex justify-between cursor-pointer"
          onClick={setShowIdx}
        >
          <span className=" text-lg font-bold text-gray-700">
            {data.title} ({data.itemCards.length})
          </span>

          <span>⬇️</span>
        </div>
        {showItems && <ItemList items={data.itemCards} />}
      </div>
    </div>
  );
};

export default RestaurantCategory;
