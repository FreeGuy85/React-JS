/**
 * 1.Header-
 *  -logo
 *  -nav items(link,cart,etc)
 * 2.Body
 *   -search bar
 *   -Resturant
 *      -card component
 * 3.Footer
 *   -copyright section
 *   -other links
 * */
import React, { lazy,Suspense, useEffect, useState} from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header/Header";
import Body from "./components/BODY/Body";
import Footer from "./components/Footer/Footer";
import About from "./components/About/About";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import RestaurantMenu from "./components/RestaurantMenu/RestaurantMenu";
import userContext from "./utils/userContext";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Cart from "./components/Cart/CartItems";


const Grocery=lazy(()=>import("./components/Grocery/Grocery"));

const AppLayout=()=>{
   const[userName,setUserName]=useState('');
   useEffect(()=>{
     const data={name:'debasis'}
        setUserName(data.name);
   },[])
  return(
   <Provider store={appStore}>
      <userContext.Provider value={{loggedinUser:userName,setUserName}}>
       <div className="app">
       <Header/>
       <Outlet/>
      <Footer />
    </div>
   </userContext.Provider>
   </Provider>
   
  )
}
const appRouter=createBrowserRouter([
   {
      path:"/",
      children:[
         {
            path:'/',
            element:<Body />
         },
        {
           path:'/about',
         element:<About/>
        },
        {
           path:'/grocery',
           element:<Suspense fallback={<h5>Loading....</h5>}>
            <Grocery/></Suspense>
        },
        {
         path:'/restaurant/:resId',
         element:<RestaurantMenu/>
        },
        {
         path:'/cart',
         element:<Cart/>
        }
      ],
      element:<AppLayout />
   },
  
])
const root=ReactDOM.createRoot(document.getElementById('root'));
  root.render(<RouterProvider router={appRouter} />);