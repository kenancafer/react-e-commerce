import { Link, useLoaderData } from "react-router-dom";
import Card from "../ProductCard/Card";
export interface BestSellerProduct {
  name: string;
  short_explanation: string;
  slug: string;
  price_info: ProductPriceInfo;
  photo_src: string;
  comment_count: number;
  average_star: number;
}
interface ProductPriceInfo {
  profit: number | null;
  total_price: number;
  discounted_price?: number | null;
  price_per_servings: number;
  discount_percentage?: number | null;
}
const BestSeller = () => {
  const data = useLoaderData() as BestSellerProduct[];
  console.log(data);
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com/";
  return (
    <>
      <h4 className="text-center font-bold my-10 ">ÇOK SATANLAR</h4>
      <div className="container mx-auto justify-center my-2 flex flex-wrap gap-6 ">
        {data && data.length > 0 ? (
          data.map((product, index) => (
            <Link key={index} to={`/products/${product.slug}`}>
              <Card
                name={product.name}
                image={`${BASE_URL}${product.photo_src}`}
                description={product.short_explanation}
                rate={product.average_star}
                comment={""}
                discountedPrice={product.price_info.discounted_price}
                price={product.price_info.total_price}
                discountPercentage={product.price_info.discount_percentage}
              />
            </Link>
          ))
        ) : (
          <p>Ürün bulunamadı.</p>
        )}
      </div>
    </>
  );
};

export default BestSeller;
