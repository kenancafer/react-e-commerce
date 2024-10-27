import { FaShoppingCart } from "react-icons/fa";

const CartIcon = () => (
  <div className="relative">
    <div className="flex md:bg-gray-400  p-3 rounded items-center text-white">
      <FaShoppingCart size={20} className="text-blue-500 md:text-white" />
      <span className="ml-2 hidden md:block">Sepet</span>
    </div>
    <div className="absolute top-2 right-10 left-6 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
      1
    </div>
  </div>
);
export default CartIcon;
