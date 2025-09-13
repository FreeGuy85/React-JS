import Resturantcard, { withPromotedLabel } from "../Card/ResturantCard";
import { useState, useEffect, useContext } from "react";
import Shimmer from "../Shimmer/Shimmer";
import { Link } from "react-router-dom";
import useBodyCard from "../../utils/useBodyCard";
import useOnlineStatus from "../../utils/useOnlineStatus";
import userContext from "../../utils/userContext";

const Body = () => {
  //const[list,setReslist]=useState([]);
  const [text, setText] = useState("");
  const resList = useBodyCard(); //this gives restaurantList
  console.log("body rendered", resList);
  const { loggedinUser, setUserName } = useContext(userContext);
  const RestaurantWithPromoted = withPromotedLabel(Resturantcard);
  const [fillteredRes, setFillteredRes] = useState([]); //we use temp list as fillteredRes as when we change it shouldnot
  //change the org reslist

  //this setFillteredList when reslist fetch data from api
  useEffect(() => {
    setFillteredRes(resList);
  }, [resList]);
  const onlineStatus = useOnlineStatus();
  if (onlineStatus === false) {
    return <h2>you're offline!!please connect to internet</h2>;
  }
  return !fillteredRes || fillteredRes.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="search p-4 m-4  mx-auto w-10/12">
        <input
          type="text"
          className="border rounded-lg p-1 w-64 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
        />
        <button
          className="search-btn bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 focus:outline-none"
          onClick={() => {
            if (text.trim() === "") {
              alert("Enter a valid Restaurant name");
              return;
            }
            console.log(text);
            const fillter = resList.filter((res) =>
              res.info.name.toLowerCase().includes(text.toLowerCase())
            );
            if (fillter.length == 0) {
              alert("No Resturant Found");
            } else {
              setFillteredRes(fillter);
              //setText("");
            }
          }}
        >
          search
        </button>
        <button
          className="filter-button bg-blue-500 text-white px-2 py-1 ml-2 rounded-lg hover:bg-blue-600 focus:outline-none"
          onClick={() => {
            const filteredList = resList.filter(
              (res) => res.info.avgRating > 4.3
            );
            setFillteredRes(filteredList);
          }}
        >
          Top-Rated resturant
        </button>
        <label className="m-1">userName:</label>
        <input
          className="border border-black ml-2 p-2 w-auto h-6"
          value={loggedinUser}
          onChange={(e) => setUserName(e.target.value)}
        />
      </div>

      <div className="res-container grid grid-cols-4 gap-4 p-4">
        {fillteredRes.map((resturant) => {
          if (!resturant.info) return null;
          return (
            <Link
              key={resturant.info.id}
              to={"/restaurant/" + resturant.info.id}
            >
              {resturant.info.avgRating >= 4.3 ? (
                <RestaurantWithPromoted resData={resturant} />
              ) : (
                <Resturantcard resData={resturant} />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};
export default Body;
