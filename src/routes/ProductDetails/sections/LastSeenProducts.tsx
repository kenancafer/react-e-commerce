import { useEffect } from "react";
import { Link } from "react-router-dom";
import Card from "../../../components/ProductCard/Card";
import { useBestSellerStore } from "../../../store/store";
import { fetchBestSellers } from "../../../components/BestSeller/loader";

const LastSeenProducts = () => {
  const bestSellerData =
    useBestSellerStore((state) => state.bestSellerData) || [];
  console.log("sa", bestSellerData);
  const setBestSellerData = useBestSellerStore(
    (state) => state.setBestSellerData
  );
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com/";

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchBestSellers();
        setBestSellerData(data);
      } catch (error) {
        console.error("Error fetching best sellers:", error);
      }
    };

    getData();
  }, [setBestSellerData]);

  return (
    <div className="my-10 ">
      <h4 className="text-center my-10 font-bold">SON GÖRÜNTÜLENEN ÜRÜNLER</h4>
      <div className="container mx-auto justify-center my-2 flex flex-wrap gap-6">
        {bestSellerData && bestSellerData.length > 0 ? (
          bestSellerData.map((product) => (
            <Link key={product.slug} to={`/products/${product.slug}`}>
              <Card
                name={product.name}
                image={`${BASE_URL}${product.photo_src}`}
                description={product.short_explanation}
                rate={product.average_star}
                comment=""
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
    </div>
  );
};

export default LastSeenProducts;
