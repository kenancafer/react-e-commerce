import { useLoaderData } from "react-router-dom";
import Comments from "../../components/Comments/comments";
import { BestSeller } from "../HomePage/root";
import MenuDropdown from "./sections/Drowdown";
import IconSide from "./sections/IconSide";
import IncreaseDecreaseBtn from "./sections/IncreaseDecreaseBtn";
import LastSeenProducts from "./sections/LastSeenProducts";
import { useState } from "react";
import { IoCheckmarkCircleOutline } from "react-icons/io5";

export interface protuctDetail {
  average_stare: number;
  comment_count: number;
  explanation: Explanation;
  name: string;
  id: number;
  short_explanation: string;
  slug: string;
  tags: string[];
  variants: Variant[];
  nutritional_content: NutritionalContent;
  amino_acid_facts: AminoAcidFact[];
  ingredients: Ingredient[];
  portion_sizes: string[];
}
interface Explanation {
  usage: string;
  features: string;
  description: string;
}
interface AminoAcidFact {
  name: string;
  amounts: string[];
}
interface Ingredient {
  aroma: string;
  value: string;
}
interface NutritionalContent {
  energy: string;
  protein: string;
  carbohydrate: string;
  sugar: string;
  fat: string;
  saturatedFat: string;
  salt: string;
  vitaminB6: string;
  DigeZyme: string;
}
interface PriceInfo {
  profit: number | null;
  total_price: number;
  discounted_price?: number | null; // Discounted price olabilir ya da olmayabilir
  price_per_servings: number;
  discount_percentage?: number | null; // Discount percentage olabilir ya da olmayabilir
}
interface Size {
  pieces: number;
  total_services: number;
  gram: number;
}
interface Variant {
  id: string;
  size: Size;
  aroma: string;
  price: PriceInfo;
  photo_src: string;
  is_available: boolean;
}
const Index = () => {
  const { data: productData } = useLoaderData() as { data: protuctDetail };
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com";
  const uniqueVariants = productData.variants.filter(
    (variant, index, self) =>
      index ===
      self.findIndex(
        (v) =>
          v.size.gram === variant.size.gram &&
          v.size.total_services === variant.size.total_services
      )
  );
  const uniqueAromas = productData.variants.filter(
    (variant, index, self) =>
      index === self.findIndex((v) => v.aroma === variant.aroma)
  );
  const [selectedSize, isSelectedSize] = useState<string | null>(
    uniqueVariants[0]?.id || ""
  );
  const [selectedAroma, isSelectedAroma] = useState<string | null>(
    uniqueAromas[0]?.id || ""
  );
  const handleVariantClick = (id: string) => {
    isSelectedSize(id);
  };
  const handleAromaClick = (id: string) => {
    isSelectedAroma(id);
    console.log("asd");
  };

  return (
    <>
      <div className="max-w-screen-lg mx-auto">
        <div className="grid grid-cols-12 p-4 gap-4 ">
          <div className="col-span-6">
            <img
              src={`${BASE_URL}${productData.variants[0].photo_src}`}
              alt=""
            />
          </div>
          <div className="col-span-6">
            <div>
              <h1 className="text-3xl font-bold">{productData.name}</h1>
              <div className="tracking-widest">
                {productData.short_explanation}
              </div>
              <span>
                {productData.average_stare} Yıldız + {productData.comment_count}{" "}
                Yorum
              </span>

              <div className="space-x-2 my-4">
                {productData.tags.map((tag, index) => (
                  <button
                    className="bg-gray-100 p-3 rounded-full cursor-auto"
                    key={index}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mt-5 font-bold text-2xl">AROMA :</h3>
              <div className="space-y-2">
                {uniqueAromas.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => handleAromaClick(variant.id)}
                    className={`relative border-4  p-3 px-10 ml-2 ${
                      selectedAroma === variant.id
                        ? "border-blue-800"
                        : "border-gray-200"
                    }`}
                  >
                    {variant.aroma}
                    {selectedAroma === variant.id && (
                      <span className="absolute top-0 right-0 translate-x-2 -translate-y-3 text-white bg-blue-800 rounded-full">
                        <IoCheckmarkCircleOutline size={20} />
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <h3 className="mt-5 font-bold text-2xl">BOYUT :</h3>
              <div className="flex my-2 space-x-4 font-medium">
                {uniqueVariants.map((variant) => (
                  <span
                    key={variant.id}
                    onClick={() => handleVariantClick(variant.id)}
                    className={`relative p-5 border-4  ${
                      selectedSize === variant.id
                        ? "border-blue-800"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold">{variant.size.gram}</div>
                      {variant.size.total_services} servis
                    </div>
                    {selectedSize === variant.id && (
                      <span className="absolute top-0 right-0 translate-x-2 -translate-y-3 text-white bg-blue-800 rounded-full">
                        <IoCheckmarkCircleOutline size={20} />
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex justify-between my-4">
              <span className="text-3xl font-bold">
                {productData.variants[0].price.total_price} TL
              </span>
              <span className="text-lg font-medium">
                {productData.variants[0].price.price_per_servings} / Servis
              </span>
            </div>
            <IncreaseDecreaseBtn />
            <IconSide />
            <MenuDropdown />
          </div>
        </div>
        <LastSeenProducts />
        <Comments />
        <BestSeller />
      </div>
    </>
  );
};

export default Index;
