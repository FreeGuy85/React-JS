import { useContext, useState } from "react";
import { logo } from "../../utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../../utils/useOnlineStatus";
import userContext from "../../utils/userContext";
import { useSelector } from "react-redux";
const Header=()=>{
 // let btn="Login"
  const[val,setVal]=useState("Login");
  const {loggedinUser}=useContext(userContext)
  const onlineStatus=useOnlineStatus();
  const cartItems=useSelector((store)=>store.cart.items)
  console.log(cartItems);
  
  return(
    <div className="flex justify-between bg-white shadow-md m-2">
     <div className="logo-container">
        <img src={logo} className="w-28"/>
     </div>
      <div className="flex items-center">
         <ul className="flex  p-4 m-4 gap-3 ">
            <li>
               Online Status:{onlineStatus===true?"✅":"🔴"}
            </li>
            <li><Link to='/'>Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/grocery">Grocery</Link></li>
          <li>Contact us</li>
          <li className=" text-slate-800 font-bold">
               <Link to='/cart'>Cart-({cartItems.length})items</Link>
          </li>
          <button type="button" className=" text-center bg-orange-500 text-white mb-2 px-4 py-[2px] rounded-lg hover:bg-orange-600 focus:outline-none"
           onClick={()=>{

              val==='Login'?setVal('Logout'):setVal('Login');
           }}
          >{val}</button>
          <li className="font-bold">{loggedinUser}</li>
         </ul>
      </div>
    </div>
  )
}
export default Header;