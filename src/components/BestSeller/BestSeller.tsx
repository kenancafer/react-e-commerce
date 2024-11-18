import { Link, useLoaderData } from "react-router-dom";
import Card from "../ProductCard/Card";
import { BestSellerProduct } from "./type";
import { useEffect } from "react";
import { useBestSellerStore } from "../../store/store";

const BestSeller = () => {
  const data = useLoaderData() as BestSellerProduct[];
  const setBestSellerData = useBestSellerStore(
    (state) => state.setBestSellerData
  );

  useEffect(() => {
    if (data && data.length > 0) {
      setBestSellerData(data); // Veriyi store'a kaydedin
    }
  }, [data, setBestSellerData]);

  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com/";

  return (
    <>
      <h4 className="text-center font-bold my-10">ÇOK SATANLAR</h4>
      <div className="container mx-auto justify-center my-2 flex flex-wrap gap-6">
        {data && data.length > 0 ? (
          data.map((product, index) => (
            <Link key={index} to={`/products/${product.slug}`}>
              <Card
                name={product.name}
                image={`${BASE_URL}${product.photo_src}`}
                description={product.short_explanation}
                rate={product.average_star}
                comment={product.comment_count.toString()}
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
