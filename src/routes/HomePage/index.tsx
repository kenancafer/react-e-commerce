import { Product, BestSeller } from "./root";
import { useLoaderData } from "react-router-dom";
import { useEffect } from "react";
import { useBestSellerStore } from "../../store/store";
import { BestSellerProduct } from "../../components/BestSeller/type";
import TopImageSection from "./sections/TopImageSection";
import BottomImageSection from "./sections/BottomImageSection";
import BottomText from "./sections/BottomText";
import MySliderPage from "../SliderPage";
const HomePage = () => {
  const data = useLoaderData() as BestSellerProduct[]; // Loader ile gelen veriyi al
  const setBestSellerData = useBestSellerStore(
    (state) => state.setBestSellerData
  );

  useEffect(() => {
    setBestSellerData(data); // Store'a veriyi kaydet
  }, [data, setBestSellerData]);
  return (
    <>
      <TopImageSection />
      <Product />
      <BestSeller />

      <BottomImageSection />
      <MySliderPage />
      <BottomText />
    </>
  );
};

export default HomePage;
