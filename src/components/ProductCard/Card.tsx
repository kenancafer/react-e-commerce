interface CardProps {
  name: string;
  image: string;
  description: string;
  price: number;
}
const Card: React.FC<CardProps> = ({ name, image, description, price }) => {
  return (
    <div className=" bg-white rounded-lg shadow-lg w-[148px]">
      <img className=" h-[148px] object-cover" src={image} alt={name} />
      <div className="px-6 py-4">
        <div className="text-l mb-2 ">{name}</div>
        <p className="text-gray-700 text-base">{description}</p>
      </div>
      <div className="px-6 py-4 flex justify-between items-center">
        <span className="font-semibold text-lg text-gray-800">
          ${price.toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default Card;
