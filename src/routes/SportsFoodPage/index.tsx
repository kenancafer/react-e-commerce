import { useEffect } from "react";
import Card from "../../components/ProteinCard/Card";
import { ProductListProps } from "../ProteinPage";
import { useProductStore } from "../../store/ProductStore";
import { Link } from "react-router-dom";

const Index: React.FC<ProductListProps> = ({
  mainCategoryId,
  subCategoryId,
}) => {
  const { products, fetchProducts, isLoading, error } = useProductStore();
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com";
  useEffect(() => {
    fetchProducts(mainCategoryId, subCategoryId);
  }, [mainCategoryId, subCategoryId]);

  if (isLoading) {
    return <p>Yükleniyor...</p>;
  }

  if (error) {
    return <p>Hata: {error}</p>;
  }
  // const [visibleCount, setVisibleCount] = useState(12);
  // const [isShowMore, setShowMore] = useState(false);
  // const text = `Vücudun tüm fonksiyonlarını sağlıklı bir şekilde yerine getirmesini sağlayan temel yapı taşlarından biri proteindir. Protein kısaca, bir veya daha fazla amino asit artığından oluşan, kas gelişiminden bağışıklık sistemine kadar birçok hayati fonksiyonda rol oynayan önemli bir moleküldür. Vücut tarafından üretilmeyen bazı esansiyel amino asitlerin protein kaynaklı besinlerle alınması, sağlıklı bir yaşam için büyük önem taşır. Sporcular ve aktif bireyler için ise yeterli protein alımı, kas onarımı ve yenilenmesi açısından kritik rol oynar.`;
  // const showMore = () => {
  //   setVisibleCount(products.length);
  // };
  // const showMoreText = () => {
  //   setShowMore(!isShowMore);
  // };
  return (
    <>
      <h1 className="text-center text-4xl font-extrabold mt-10">
        SPOR GIDALARI
      </h1>
      <div className="container mx-auto flex justify-center my-2">
        <div className="grid grid-cols-12 gap-4 w-full max-w-screen-lg">
          {products.map((product) => (
            <div
              key={product.id}
              className="col-span-6 p-4 md:p-0 sm:col-span-6 lg:col-span-3 flex justify-center"
            >
              <Link to={`/products/${product.slug}`}>
                <Card
                  name={product.name}
                  photo_src={`${BASE_URL}${product.photo_src}`}
                  description={product.short_explanation}
                  comment={product.comment_count}
                  discountedPrice={product.price_info.discounted_price}
                  discountPercentage={product.price_info.discount_percentage}
                  rating={product.average_star}
                  price={product.price_info.total_price}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
      {/* Eğer tüm ürünler gösterilmiyorsa "Daha fazla göster" butonu */}
      {/* {visibleCount < products.length && (
        <div className="flex justify-center my-4">
          <button
            className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            onClick={showMore}
          >
            Daha fazla göster
          </button>
        </div>
      )} */}
      <div className="text-center my-10">
        Toplam {products.length} ürün görüntüleniyor
      </div>
      {/* <div className="container mx-auto max-w-5xl mx-auto  my-10">
        <p className="text-base text-justify">
          {isShowMore ? text : text.substring(0, 175)}
        </p>
        {text.length > 100 && (
          <button className="text-blue-500 text-medium" onClick={showMoreText}>
            {isShowMore ? "Daha az göster" : "Daha fazla göster"}
          </button>
        )}
      </div> */}
    </>
  );
};

export default Index;
