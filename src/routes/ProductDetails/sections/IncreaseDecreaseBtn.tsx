import { useState } from "react";
import { useCartStore } from "../../../store/cartStore";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface IncreaseDecreaseBtnProps {
  selectedVariant: {
    photo_src: string;
    price: {
      discounted_price: number | null;
      total_price: number;
    };
    aroma?: string;
    size: {
      gram: number | undefined;
      pieces: number;
    };
  };
  productName: string;
}

const IncreaseDecreaseBtn = ({
  selectedVariant,
  productName,
}: IncreaseDecreaseBtnProps) => {
  const [count, setCount] = useState(1);

  // Zustand sepet işlevi
  const addToCart = useCartStore((state) => state.addToCart);

  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com";

  // Miktarı azalt
  const decreaseBtn = () => {
    setCount((prevCount) => Math.max(1, prevCount - 1));
  };

  // Miktarı arttır
  const increaseBtn = () => {
    setCount((prevCount) => prevCount + 1);
  };

  // Sepete ekleme işlemi
  const handleAddToCart = () => {
    const uniqueKey = `${selectedVariant.aroma || "default"}-${
      selectedVariant.size.gram || "default"
    }-${selectedVariant.size.pieces || 1}`;
    toast.success("Ürün sepete eklendi!", {
      position: "bottom-right",
      autoClose: 3000, // 3 saniye sonra kapanır
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    });
    addToCart({
      id: uniqueKey,
      name: productName,
      price:
        selectedVariant.price.discounted_price ??
        selectedVariant.price.total_price,
      quantity: count,
      imgUrl: `${BASE_URL}${selectedVariant.photo_src}`,
      aroma: selectedVariant.aroma || "Belirtilmemiş",
      size: selectedVariant.size.gram ?? 0,
      pieces: selectedVariant.size.pieces,
    });
    setCount(1);
  };

  return (
    <div>
      <div className="flex">
        <div className="flex items-center rounded">
          <button
            onClick={decreaseBtn}
            className="bg-gray-200 p-2 hover:bg-gray-300 rounded-l-lg text-lg font-bold w-10 h-10 flex items-center justify-center border border-gray-300"
          >
            -
          </button>

          <span className="text-xl font-semibold bg-gray-50 border-x-0 border-gray-300 text-gray-900 flex items-center justify-center py-2 px-4">
            {count}
          </span>

          <button
            onClick={increaseBtn}
            className="bg-gray-200 p-2 hover:bg-gray-300 rounded-r-lg text-lg font-bold w-10 h-10 flex items-center justify-center border border-gray-300"
          >
            +
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          className="bg-black text-white p-4 rounded ml-4 w-full hover:bg-gray-800"
        >
          SEPETE EKLE
        </button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default IncreaseDecreaseBtn;
