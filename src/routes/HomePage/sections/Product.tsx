import { useState } from "react";
import ImageCard from "../../../components/ImageCard/Card";
import {
  focus,
  ginseng,
  multivitamin,
  sa,
  selenium,
  zma,
} from "../../../assets/images/CardPics/ImageImports";
const Product = () => {
  const [products] = useState([
    {
      id: 1,
      imageUrl: ginseng,
      title: "PROTEİN",
      to: "/Protein",
    },
    {
      id: 2,
      imageUrl: multivitamin,
      title: "VİTAMİNLER",
      to: "/Vitamins",
    },
    {
      id: 3,
      imageUrl: selenium,
      title: "SAĞLIK",
      to: "/Health",
    },
    {
      id: 4,
      imageUrl: focus,
      title: "SPOR GIDALARI",
      to: "/SportsFood",
    },
    {
      id: 5,
      imageUrl: zma,
      title: "GIDA",
      to: "/Food",
    },
    {
      id: 6,
      imageUrl: sa,
      title: "TÜM ÜRÜNLER",
      to: "/AllProduct",
    },
  ]);

  return (
    <>
      <div className="container max-w-screen-xl mx-auto flex flex-wrap justify-center gap-3 p-4">
        {products.map((product, index) => (
          <ImageCard
            key={index}
            imageUrl={product.imageUrl}
            title={product.title}
            reviewLink={product.to}
          />
        ))}
      </div>
    </>
  );
};

export default Product;
