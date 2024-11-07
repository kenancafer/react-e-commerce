import { useState } from "react";
import Card from "../../components/ProteinCard/Card";
import { useLoaderData } from "react-router-dom";

interface proteinInterface {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
}
interface Product {
  average_star: number;
  comment_count: string;
  name: string;
  id: string;
  photo_src: string;
  price_info: ProductPriceInfo;
  short_explanation: string;
  slug: string;
}
interface ProductPriceInfo {
  profit: number | null;
  total_price: number;
  discounted_price?: number | null; // Discounted price olabilir ya da olmayabilir
  price_per_servings: number;
  discount_percentage?: number | null; // Discount percentage olabilir ya da olmayabilir
}

const Index: React.FC = () => {
  const [isShowMore, setShowMore] = useState(false);
  const text = `Vücudun tüm fonksiyonlarını sağlıklı bir şekilde yerine getirmesini sağlayan temel yapı taşlarından biri proteindir. Protein kısaca, bir veya daha fazla amino asit artığından oluşan, kas gelişiminden bağışıklık sistemine kadar birçok hayati fonksiyonda rol oynayan önemli bir moleküldür. Vücut tarafından üretilmeyen bazı esansiyel amino asitlerin protein kaynaklı besinlerle alınması, sağlıklı bir yaşam için büyük önem taşır. Sporcular ve aktif bireyler için ise yeterli protein alımı, kas onarımı ve yenilenmesi açısından kritik rol oynar.`;
  const showMoreText = () => {
    setShowMore(!isShowMore);
  };
  const data = useLoaderData() as proteinInterface;
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com/";
  console.log(data);
  return (
    <>
      <h1 className="text-center text-4xl font-extrabold mt-10">TÜM ÜRÜNLER</h1>
      <div className="container mx-auto flex justify-center my-2">
        <div className="grid grid-cols-12 gap-4 w-full max-w-screen-lg">
          {data.results.map((product, index) => (
            <div
              key={index}
              className="col-span-6 p-4 md:p-0 sm:col-span-6 lg:col-span-3 flex justify-center"
            >
              <Card
                name={product.name}
                image={`${BASE_URL}${product.photo_src}`}
                description={product.short_explanation}
                comment={product.comment_count}
                rating={product.average_star}
                price={product.price_info.total_price}
                discountedPrice={product.price_info.discounted_price}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="text-center my-10">
        Toplam {data.results.length} ürün görüntüleniyor
      </div>
      <div className="container mx-auto max-w-5xl mx-auto  my-10">
        <p className="text-base text-justify">
          {isShowMore ? text : text.substring(0, 175)}
        </p>
        {text.length > 100 && (
          <button className="text-blue-500 text-medium" onClick={showMoreText}>
            {isShowMore ? "Daha az göster" : "Daha fazla göster"}
          </button>
        )}
      </div>
    </>
  );
};

export default Index;
