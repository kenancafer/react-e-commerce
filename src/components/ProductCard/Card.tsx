import { FaRegStar, FaStar } from "react-icons/fa";

interface CardProps {
  name: string;
  image: string;
  description: string;
  comment?: number | string;
  rate: number;
  price: number;
  discountedPrice?: number | null;
  discountPercentage?: number | null;
}

const Card: React.FC<CardProps> = ({
  name,
  image,
  description,
  comment,
  rate,
  price,
  discountedPrice,
  discountPercentage,
}) => {
  return (
    <div className="bg-white rounded-lg w-[148px] relative">
      {discountPercentage && (
        <span className="absolute top-0 right-0 -translate-y-6 bg-red-500 text-white text-xs font-medium p-2 rounded text-center flex flex-col">
          <span>%{discountPercentage}</span>
          <span>indirim</span>
        </span>
      )}

      <img
        className="h-[148px] w-full object-cover rounded-t-lg"
        src={image}
        alt={name}
      />
      <div className="px-4 py-3">
        <h2 className="text-[16px] font-semibold ">{name}</h2>
        <p className="text-gray-700 font-medium text-[12px] mt-1 ">
          {description}
        </p>

        {/* Yorum Sayısı */}
        {comment && (
          <p className="text-sm text-gray-500 mt-1">{comment} Yorum</p>
        )}

        {/* Yıldız Değerlendirmesi */}
        <div className="flex my-2">
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index}>
              {index < rate ? (
                <FaStar className="text-yellow-500" />
              ) : (
                <FaRegStar className="text-gray-300" />
              )}
            </span>
          ))}
        </div>

        {/* Fiyat Bilgisi */}
        <div className="font-semibold text-lg text-gray-800">
          {discountedPrice ? (
            <>
              <span>{discountedPrice} TL</span>
              <span className="text-red-600 text-sm ml-2 line-through">
                {price.toFixed(2)} TL
              </span>
            </>
          ) : (
            <span>{price} TL</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Card;
