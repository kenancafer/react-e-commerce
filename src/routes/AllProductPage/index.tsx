import { useEffect, useState } from "react";
import Card from "../../components/ProteinCard/Card";
import { Link, useLoaderData } from "react-router-dom";
import { proteinInterface, Product } from "./types";

const Index: React.FC = () => {
  const [isShowMore, setShowMore] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1); // Sayfa numarasını tutan state
  const [isLoading, setIsLoading] = useState(false); // Yükleniyor durumunu tutan state
  const data = useLoaderData() as proteinInterface;
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com/";
  const text = `Vücudun tüm fonksiyonlarını sağlıklı bir şekilde yerine getirmesini sağlayan temel yapı taşlarından biri proteindir. Protein kısaca, bir veya daha fazla amino asit artığından oluşan, kas gelişiminden bağışıklık sistemine kadar birçok hayati fonksiyonda rol oynayan önemli bir moleküldür. Vücut tarafından üretilmeyen bazı esansiyel amino asitlerin protein kaynaklı besinlerle alınması, sağlıklı bir yaşam için büyük önem taşır. Sporcular ve aktif bireyler için ise yeterli protein alımı, kas onarımı ve yenilenmesi açısından kritik rol oynar.`;

  const showMoreText = () => {
    setShowMore(!isShowMore);
  };

  useEffect(() => {
    if (data?.results && Array.isArray(data.results)) {
      setProducts(data.results);
    }
  }, [data]);

  const fetchProducts = async (page: number) => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `https://fe1111.projects.academy.onlyjs.com/api/v1/products?limit=12&offset=${
          (page - 1) * 12
        }`
      );
      const data = await response.json();
      console.log("API Yanıtı:", data);
      setIsLoading(false);

      if (data?.status === "success" && Array.isArray(data.data.results)) {
        setProducts((prev) => {
          const newProducts = data.data.results;
          const allProducts = [...prev, ...newProducts];
          const uniqueProducts = [
            ...new Map(allProducts.map((item) => [item.id, item])).values(),
          ];
          return uniqueProducts;
        });
      } else {
        console.error("API'den geçerli veri alınamadı:", data);
      }
    } catch (error) {
      setIsLoading(false);
      console.error("Veri çekme hatası:", error);
    }
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  const handleScroll = () => {
    const bottom =
      window.innerHeight + document.documentElement.scrollTop ===
      document.documentElement.offsetHeight;
    if (bottom && !isLoading) {
      setPage((prevPage) => prevPage + 1);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isLoading]);

  return (
    <>
      <h1 className="text-center text-4xl font-extrabold my-10">TÜM ÜRÜNLER</h1>
      <div className="container mx-auto flex justify-center my-2">
        <div className="grid grid-cols-12 gap-4 max-w-screen-lg">
          {products.map((product, index) => (
            <div
              key={index}
              className="col-span-6 p-4 md:p-0 md:col-span-4 lg:col-span-3 flex justify-center "
            >
              <Link to={`/products/${product.slug}`}>
                <Card
                  name={product.name}
                  photo_src={`${BASE_URL}${product.photo_src}`}
                  description={product.short_explanation}
                  comment={product.comment_count}
                  rating={product.average_star}
                  price={product.price_info.total_price}
                  discountedPrice={product.price_info.discounted_price}
                  discountPercentage={product.price_info.discount_percentage}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center my-10">
        Toplam {products.length} ürün görüntüleniyor
      </div>

      <div className="container mx-auto max-w-5xl mx-auto my-10">
        <p className="text-base text-justify">
          {isShowMore ? text : text.substring(0, 175)}
        </p>
        {text.length > 100 && (
          <button className="text-blue-500 text-medium" onClick={showMoreText}>
            {isShowMore ? "Daha az göster" : "Daha fazla göster"}
          </button>
        )}
      </div>

      {isLoading && <div className="text-center">Yükleniyor...</div>}
    </>
  );
};

export default Index;
