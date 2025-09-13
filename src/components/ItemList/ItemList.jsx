import { useDispatch } from "react-redux";
import { CDN_URL } from "../../utils/constants";
import { addItem } from "../../utils/cartSlice";
const ItemList = ({ items }) => {
  const dispatch=useDispatch();
  function handelItems(item){
    dispatch(addItem(item));
  }
  
  return (
    <div>
      {items?.map((item) => (
        <div  key={item.card.info.categoryId}
        className="p-2 m-2 relative border-gray-300 border-b-2 text-left"
        >
          <div className="relative w-[100px]h-[100px]">
            <img src={CDN_URL+item.card.info.imageId} className="w-[80px] absolute left-[450px] rounded-sm object-cover" />
             <button className="absolute top-1 right-2 p-1 bg-orange-500 text-white text-xs rounded"
             onClick={()=>handelItems(item)}
             >Add+</button>
          </div>
         
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-600">{item.card.info.name}</span>
            <span className="font-bold text-gray-500">₹{(item.card.info.defaultPrice ? item.card.info.defaultPrice / 100 :item.card.info.price / 100 )}</span>
          </div>
          <p className="text-sm overflow-hidden text-gray-600 p-2">{item.card.info.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
