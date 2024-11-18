import { FaRegStar, FaStar } from "react-icons/fa";

interface CardProps {
  name: string;
  image: string;
  description: string;
  comment: string;
  rating: number;
  price: number;
  discountedPrice?: number | null;
  discountPercentage?: number | null;
}
const Card: React.FC<CardProps> = ({
  name,
  image,
  description,
  comment,
  rating,
  price,
  discountedPrice,
  discountPercentage,
}) => {
  console.log("Discount Percentage:", discountPercentage);
  const rate = Math.round(rating);

  return (
    <div className=" bg-white  relative">
      {discountPercentage && (
        <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-medium p-2 rounded text-center flex flex-col">
          <span>%{discountPercentage}</span>
          <span>indirim</span>
        </span>
      )}
      <img
        className="h-[277px] w-[250px] object-cover "
        src={image}
        alt={name}
      />
      <div className="px-6 py-4">
        <div className="text-[16px] mb-2 font-semibold">{name}</div>
        <p className="text-gray-700 font-medium text-[11px]">{description}</p>
        <div className="">{comment} Yorum</div>
        <div className="flex items-center">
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
        <span className="font-semibold text-lg text-gray-800">
          {discountedPrice ? (
            <>
              <span>{discountedPrice.toFixed(2)} TL</span>
              <span className="text-red-600 line-through text-sm ml-2">
                {price.toFixed(2)} TL
              </span>
            </>
          ) : (
            <span>{price.toFixed(2)} TL</span>
          )}
        </span>
      </div>
    </div>
  );
};

export default Card;
