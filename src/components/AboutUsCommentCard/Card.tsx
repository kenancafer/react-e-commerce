import { FaRegStar, FaStar } from "react-icons/fa";

interface Comment {
  rate: number;
  name: string;
  productName: string;
  comment: string;
  commentTitle: string;
}
const Card: React.FC<Comment> = ({
  rate,
  name,
  productName,
  comment,
  commentTitle,
}) => {
  return (
    <div className="p-4  rounded shadow-lg bg-gray-100 my-10">
      <div className="flex items-center mb-2">
        <div className="flex">
          <div className="mx-3 flex items-center">
            {/* Yıldız derecelendirmesi */}
            {Array.from({ length: 5 }, (_, index) => (
              <span key={index}>
                {index < rate ? (
                  <FaStar size={20} className="text-yellow-500" />
                ) : (
                  <FaRegStar size={20} className="text-gray-300" />
                )}
              </span>
            ))}
          </div>
          {/* Kullanıcının ismi */}
          <span className="font-bold text-lg">{name}</span>
        </div>
      </div>

      {/* Kullanıcı yorumu */}

      <p className="font-bold">{commentTitle}</p>
      <p className="text-gray-700">{comment}</p>
      {/* Ürünün ismi */}
      <div className="text-center my-10">
        <span className="ml-4 text-gray-600">HAKKINDA {productName}</span>
      </div>
    </div>
  );
};

export default Card;
