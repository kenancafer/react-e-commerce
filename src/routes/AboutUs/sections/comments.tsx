import { useState } from "react";
import Card from "../../../components/AboutUsCommentCard/Card";
import comments from "./text";
const Comments = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const commentsPerPage = 5;

  // Gösterilecek yorumları hesaplayın
  const currentComments = comments.slice(
    (currentPage - 1) * commentsPerPage,
    currentPage * commentsPerPage
  );

  // Sayfa değiştirme fonksiyonu
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  // Toplam sayfa sayısını hesaplayın
  const totalPages = Math.ceil(comments.length / commentsPerPage);
  return (
    <div className="container mx-auto max-w-screen-xl">
      <hr />
      yıldızlar
      <hr />
      <div className="my-4 py-4">
        <span className="border p-4 bg-gradient-to-t from-blue-500 to-blue-800 text-white rounded-full">
          ÜRÜN İNCELEMELERİ
        </span>
      </div>
      <div className="flex items-center bg-white px-4 py-3 sm:px-6 ">
        {/* Yorumları Göster */}
        <ul>
          {currentComments.map((comments, index) => (
            <li key={index}>
              <Card
                key={index}
                rate={comments.rate}
                name={comments.name}
                productName={comments.productName}
                comment={comments.comment}
                commentTitle={comments.commentTitle}
              />
            </li>
          ))}
        </ul>
      </div>
      {/* Sayfalama */}
      <div className="flex flex-1 justify-center my-4">
        <button
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className="mr-2 px-4 py-2 bg-gray-300 rounded"
        >
          Önceki
        </button>

        {/* Dinamik Sayfa Numaraları */}
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => paginate(index + 1)}
            className={`px-4 py-2 mx-1 rounded ${
              currentPage === index + 1
                ? "bg-indigo-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="ml-2 px-4 py-2 bg-gray-300 rounded"
        >
          Sonraki
        </button>
      </div>
    </div>
  );
};

export default Comments;
