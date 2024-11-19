import { useEffect, useState, useRef } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { IoCaretForward } from "react-icons/io5";
import { MdOutlineShoppingCart } from "react-icons/md";
import Card from "../../SepetCard/Card";
import { useCartStore } from "../../../store/cartStore";
import { Link } from "react-router-dom";

const Sepet: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const cartItems = useCartStore((state) => state.cartItems);
  console.log(cartItems);
  const cartCount = cartItems.length;

  // Sepet içerisindeki toplam fiyatı hesapla
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsCartOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsCartOpen(false); // Ekran boyutu küçükse sepeti kapat
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize); // Temizlik yap
    };
  }, []);

  useEffect(() => {
    setIsCartOpen(false);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        className="flex items-center justify-center bg-gray-400 p-3 rounded text-white cursor-pointer"
        onClick={toggleCart}
      >
        <MdOutlineShoppingCart
          size={30}
          className="text-blue-500 md:text-white"
        />
        <span className="ml-2 hidden md:block">SEPET</span>
      </div>
      <div className="absolute top-2 right-9 -translate-x-8 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
        {cartCount}
      </div>

      {/* Sepet Açılır Paneli */}
      <div
        className={`fixed bg-slate-300 top-0 right-0 w-[400px] md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 ${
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
              Toplam: <span>{totalPrice} TL</span>
            </div>
            <Link
              onClick={() => setIsCartOpen(false)}
              to={"/PaymentPage"}
              className="bg-black w-full p-4 rounded text-white font-bold flex justify-center items-center my-5 gap-2"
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
