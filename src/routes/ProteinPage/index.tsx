import { useEffect } from "react";
import Card from "../../components/ProteinCard/Card";
import { useProductStore } from "../../store/ProductStore";
import { Link } from "react-router-dom";

export interface ProductListProps {
  mainCategoryId: string;
  subCategoryId?: string;
  subChildrenId?: string;
}
const Index: React.FC<ProductListProps> = ({
  mainCategoryId,
  subCategoryId,
}) => {
  const { products, fetchProducts, isLoading, error } = useProductStore();
  console.log(products);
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
  return (
    <>
      <h1 className="text-center text-4xl font-extrabold mt-10">PROTEİN</h1>
      <div className="container mx-auto flex justify-center my-2">
        <div className="grid grid-cols-12 gap-4 w-full max-w-screen-lg">
          {products.map((product, index) => (
            <div
              key={index}
              className="col-span-6 p-4 md:p-0 sm:col-span-6 lg:col-span-3 flex justify-center"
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
    </>
  );
};

export default Index;
