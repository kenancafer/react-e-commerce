interface CardProps {
  name: string;
  image: string;
  description: string;
  comment: string;
  stars: string;
  price: number;
  discountedPrice?: number;
}
const Card: React.FC<CardProps> = ({
  name,
  image,
  description,
  comment,
  stars,
  discountedPrice,
  price,
}) => {
  return (
    <div className=" bg-white rounded-lg w-[148px]">
      <img className="h-[148px] object-cover" src={image} alt={name} />
      <div className="px-6 py-4">
        <div className="text-[16px] mb-2 font-semibold">{name}</div>
        <p className="text-gray-700 font-medium text-[11px]">{description}</p>
        <span>{comment}</span>
        <div>{stars}</div>
        <span className="font-semibold text-lg text-gray-800">
          {price.toFixed(2)} {discountedPrice} TL
        </span>
      </div>
    </div>
  );
};

export default Card;
