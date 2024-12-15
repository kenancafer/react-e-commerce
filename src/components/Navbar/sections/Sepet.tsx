import { useEffect, useState } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { IoCaretForward } from "react-icons/io5";
import { MdOutlineShoppingCart } from "react-icons/md";
import Card from "../../SepetCard/Card";
import { useCartStore } from "../../../store/cartStore";
import { Link } from "react-router-dom";

const Sepet: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartItems = useCartStore((state) => state.cartItems);
  const cartCount = cartItems.length;

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsCartOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    setIsCartOpen(false);
  }, []);

  return (
    <div className="relative">
      <div
        className="flex items-center justify-center bg-gray-400 px-4 py-2 ml-5 rounded text-white cursor-pointer"
        onClick={toggleCart}
      >
        <MdOutlineShoppingCart size={30} className="md:text-white" />
        <span className="ml-2 hidden md:block">SEPET</span>
      </div>

      <div className="absolute md:hidden top-1 -right-8 -translate-x-12 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
        {cartCount}
      </div>

      <div className="absolute hidden md:flex top-1 right-7 -translate-x-12 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
        {cartCount}
      </div>

      {/*Karartma Efekti Verilen Yer */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-65 z-10"></div>
      )}
      {/* Sepet Açılır Paneli */}
      <div
        className={`fixed bg-slate-300 top-0 right-0 w-[400px] z-50 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          onClick={toggleCart}
          className="text-red-500 mt-4 fixed top-0 right-5"
        >
          <IoIosCloseCircleOutline size={30} />
        </button>
        <div className="flex flex-col h-full">
          <div className="text-xl font-bold text-center w-full bg-white p-4">
            SEPETİM
          </div>

          <div className="p-4 flex-grow overflow-auto">
            <Card />
          </div>

          {/* Toplam Fiyat ve Devam Et Butonu */}
          <div className="bg-white p-4">
            <div className="text-right font-bold">
              Toplam: <span>{totalPrice.toFixed(2)} TL</span>
            </div>
            <Link
              onClick={(e) => {
                if (cartItems.length === 0) {
                  e.preventDefault(); // Tıklamayı engelle
                } else {
                  setIsCartOpen(false); // Koşul sağlandığında çalıştır
                }
              }}
              to={"/PaymentPage"}
              className={`bg-black w-full p-4 rounded text-white font-bold flex justify-center items-center my-5 gap-2 ${
                cartItems.length === 0
                  ? "cursor-not-allowed pointer-events-none bg-gray-300"
                  : ""
              }`}
            >
              DEVAM ET <IoCaretForward size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sepet;
