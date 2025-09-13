import { CDN_URL } from "../../utils/constants";

const Resturantcard=({resData})=>{
   if (!resData) return null;
   const { name, avgRating, cuisines,costForTwo, slaString, areaName, cloudinaryImageId } = resData.info;
    return(
       <div className="res-card text-gray-500 text-sm truncate">
        <img src={CDN_URL+
               cloudinaryImageId
            }
             className="object-cover "
            
        />
        <div className="res-info bg-white p-4 rounded-lg shadow space-y-3">
              <h3 className="text-lg font-semibold truncate">{name}</h3>
              <span className="rating text-yellow-500 font-medium">{avgRating ? `⭐ ${avgRating}` : 'No Ratings'}</span>
              <div className="cuisine text-gray-600 overflow-hidden">  <p >{cuisines.join()}</p> </div>
             
              <p className="text-gray-700 text-sm">{costForTwo}-{slaString}</p>
              <p className="location text-gray-700 text-sm truncate">{areaName}</p>
              <button className="booking-btn bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 focus:outline-none">Table booking</button>
        </div>

         
       </div>
    )
}
export const withPromotedLabel=(Resturantcard)=>{
   return (props)=>{
      return(
         <div className="relative">
            <label className="absolute top-1 left-1 bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded">Promoted</label>
            <Resturantcard {...props}/>
         </div>
      )
   }}
export default Resturantcard;