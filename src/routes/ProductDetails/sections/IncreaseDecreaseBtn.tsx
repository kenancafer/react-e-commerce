import { useState } from "react";

const IncreaseDecreaseBtn = () => {
  const [count, setCount] = useState(0);
  const decreaseBtn = () => {
    if (count > 0) {
      setCount((oldCount) => oldCount - 1);
    }
  };
  const increaseBtn = () => {
    setCount((oldCount) => oldCount + 1);
  };
  return (
    <div>
      <div className="flex ">
        <div className="flex items-center rounded ">
          <button
            onClick={decreaseBtn}
            className="bg-gray-200 p-2 h-[70px] hover:bg-gray-300 rounded-s-lg text-lg font-bold w-10 h-10 flex items-center justify-center border border-r border-gray-300"
          >
            -
          </button>

          <span className="text-xl w-[50px] h-[70px] font-semibold bg-gray-50 border-x-0 border-gray-300 h-10 items-center text-gray-900 text-sm flex items-center justify-center w-full py-2 border">
            {count}
          </span>

          <button
            onClick={increaseBtn}
            className="bg-gray-200 h-[70px] p-2 hover:bg-gray-300 rounded-e-lg text-lg font-bold w-10 h-10 flex items-center justify-center border-l border border-gray-300    border-gray-300"
          >
            +
          </button>
        </div>
        <button className="bg-black text-white p-4 w-full rounded mx-2">
          SEPETE EKLE
        </button>
      </div>
    </div>
  );
};

export default IncreaseDecreaseBtn;
