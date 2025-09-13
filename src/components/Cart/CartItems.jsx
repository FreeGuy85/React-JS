import { useDispatch, useSelector } from "react-redux";
import ItemList from "../ItemList/ItemList";
import { clearCart } from "../../utils/cartSlice";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();
  const handelClearCart = () => {
    dispatch(clearCart());
  };
  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 rounded-lg shadow-md mt-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Cart Items
      </h1>
      <div className="flex justify-end mb-4">
        <button
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          onClick={handelClearCart}
        >
          Clear Cart
        </button>
      </div>
 
      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-center">
          Your cart is empty!Add Items to Cart
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden">
          <ItemList items={cartItems} />
        
          </div>
      )}
    </div>
  );
};
export default Cart;
