interface CardProps {
  name: string;
  image: string;
  description: string;
  comment: string;
  rating: number;
  price: number;
  discountedPrice?: number;
}
const Card: React.FC<CardProps> = ({
  name,
  image,
  description,
  comment,
  rating,
  discountedPrice,
  price,
}) => {
  const stars = Math.round(rating);

  return (
    <div className=" bg-white container w-[400px]">
      <img
        className="h-[277px] w-[277px] object-cover"
        src={image}
        alt={name}
      />
      <div className="px-6 py-4">
        <div className="text-[16px] mb-2 font-semibold">{name}</div>
        <p className="text-gray-700 font-medium text-[11px]">{description}</p>
        <div className="">{comment}</div>
        <div className="flex items-center">
          <div>{"★".repeat(stars) + "☆".repeat(5 - stars)}</div>
          {/* Yıldızları göster */}
        </div>
        <span className="font-semibold text-lg text-gray-800">
          {price.toFixed(2)} {discountedPrice} TL
        </span>
      </div>
    </div>
  );
};

export default Card;
