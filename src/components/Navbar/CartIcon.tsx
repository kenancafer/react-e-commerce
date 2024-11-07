import { useEffect, useState, useRef } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { IoCaretForward } from "react-icons/io5";
import { useLocation } from "react-router-dom";

const CartIcon = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const location = useLocation();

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
  }, [location]);
  return (
    <div className="relative" ref={dropdownRef}>
      <div
        className="flex md:bg-gray-400 p-3 rounded items-center text-white cursor-pointer"
        onClick={toggleCart}
      >
        <FaShoppingCart size={20} className="text-blue-500 md:text-white" />
        <span className="ml-2 hidden md:block">Sepet</span>
      </div>
      <div className="absolute top-2 right-10 left-6 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
        1
      </div>

      {/* Sepet Açılır Paneli */}
      <div
        className={`fixed bg-slate-300 top-0 right-0 w-1/4 h-full bg-white shadow-lg transform transition-transform duration-300 ${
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
          {/* Sepet içeriği buraya gelecek */}

          <div className="p-4 flex-grow overflow-auto"></div>
          <div className="bg-white p-4">
            <span className="block text-right">TOPLAM "Bu kadar" TL</span>
            <button className="bg-black w-full p-4 rounded text-white font-bold flex justify-center items-center my-5 gap-2">
              DEVAM ET <IoCaretForward size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartIcon;
