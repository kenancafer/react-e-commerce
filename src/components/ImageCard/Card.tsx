import React from "react";
interface ImageCardProps {
  imageUrl: string;
  title: string;
  onClick: () => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ imageUrl, title, onClick }) => {
  return (
    <div className=" relative group ">
      {/* Fotoğraf */}
      <img
        src={imageUrl}
        alt={title}
        className="w-[329px] h-[150px]  object-cover rounded-lg"
      />
      {/* Üstte Yazı */}
      <div className="absolute top-0 left-50 right-10 bottom-10 flex items-center justify-center font-bold transition-opacity duration-300">
        <strong className="text-gray text-lg ">{title}</strong>
      </div>
      {/* İncele Butonu */}
      <button
        onClick={onClick}
        className="absolute bottom-4 right-12 transform -translate-x-1/6 bg-gray-900 text-white font-bold px-10 py-2 rounded-lg transition duration-300 hover:bg-gray-700"
      >
        İncele
      </button>
    </div>
  );
};

export default ImageCard;
