import { FaShoppingCart } from "react-icons/fa";

const Sepet: React.FC = () => {
  return (
    <div className="relative">
      <div className="hidden md:flex bg-gray-400 p-3 rounded flex items-center">
        <FaShoppingCart size={30} className="h-5 text-white" />
        <span className="ml-2 text-white hidden md:block">Sepet</span>
      </div>
      {/* Yuvarlak sayı */}
      <div className="hidden md:flex absolute top-5 right-15 transform translate-x-7 -translate-y-4 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
        1
      </div>
    </div>
  );
};

export default Sepet;
