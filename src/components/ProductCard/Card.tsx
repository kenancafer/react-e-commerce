import { FaRegStar, FaStar } from "react-icons/fa";

interface CardProps {
  name: string;
  image: string;
  description: string;
  comment: string;
  rate: number;
  price: number;
  discountedPrice?: number;
}
const Card: React.FC<CardProps> = ({
  name,
  image,
  description,
  comment,
  rate,
  discountedPrice,
  price,
}) => {
  return (
    <div className=" bg-white rounded-lg w-[148px]">
      <img className="h-[148px] object-cover" src={image} alt={name} />
      <div className="px-6 py-4">
        <div className="text-[16px] mb-2 font-semibold">{name}</div>
        <p className="text-gray-700 font-medium text-[12px]">{description}</p>
        <span>{comment}</span>
        <div>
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
          <span className="font-semibold text-lg text-gray-800">
            {price.toFixed(2)} {discountedPrice} TL
            <span className="text-red-600 line-through">{discountedPrice}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
