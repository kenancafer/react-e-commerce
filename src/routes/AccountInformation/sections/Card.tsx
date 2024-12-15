import React from "react";
interface CardProps {
  photo_src: string;
  name: string;
  status: string;
  date_of_purchase: string;
  order_number: string;
}
const Card: React.FC<CardProps> = ({
  photo_src,
  name,
  status,
  date_of_purchase,
  order_number,
}) => {
  return (
    <div className="grid grid-cols-12 flex items-center justify-between mt-10 border-b border-gray-300 mb-2">
      <div className="col-span-2">
        <img src={photo_src} alt="" width={"120px"} className="mb-2" />
      </div>
      <div className="col-span-6 ">
        <div
          className={`${
            status === "Teslim Edildi" ? "text-green-500" : " text-red-500"
          }`}
        >
          {status}
        </div>
        <div>{name}</div>
        <div>{date_of_purchase}</div>
        <div>{order_number} sipariş no</div>
      </div>
      <div className="col-span-4 ">
        <button className="border border-gray-200 rounded p-4 hover:bg-gray-100 transition">
          Detayı görüntüle
        </button>
      </div>
    </div>
  );
};

export default Card;
