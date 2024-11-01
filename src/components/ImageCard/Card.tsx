import React from "react";
import { useNavigate } from "react-router-dom";
interface ImageCardProps {
  imageUrl: string;
  title: string;
  reviewLink: string;
}

const ImageCard: React.FC<ImageCardProps> = ({
  imageUrl,
  title,
  reviewLink,
}) => {
  const navigate = useNavigate();
  const handleReviewClick = () => {
    navigate(reviewLink); // İnceleme sayfasına yönlendir
  };
  const titleArray = title.split(" ");

  return (
    <div className=" relative group ">
      {/* Fotoğraf */}
      <img
        src={imageUrl}
        alt={title}
        className="w-[329px] h-[150px]  object-cover rounded-lg"
      />
      {/* Üstte Yazı */}
      <div className="absolute top-8 right-10">
        {titleArray.map((word, index) => (
          <span key={index} className="block font-black text-2xl text-right">
            {word}
          </span>
        ))}
      </div>
      {/* İncele Butonu */}
      <button
        onClick={handleReviewClick}
        className="absolute top-[100px] left-[175px] bg-black text-white font-black px-10 py-2 rounded-lg transition duration-300 hover:bg-gray-900"
      >
        İNCELE
      </button>
    </div>
  );
};

export default ImageCard;
