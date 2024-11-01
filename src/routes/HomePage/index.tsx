import headerPicture from "../../assets/images/homepage-pic.jpeg";
import homePageBottomPic from "../../assets/images/homepage-bottom.png";
import { Product, BestSeller } from "./root";
import BottomText from "./sections/BottomText";
import CommentsSlider from "../../components/BlazeSlider/BlazeSlider";
const comments = [
  {
    id: 1,
    rate: 5,
    name: "Ahmet",
    commentTitle: "Harika!",
    comment: "Bu ürünü çok beğendim!",
  },
  {
    id: 2,
    rate: 4,
    name: "Ayşe",
    commentTitle: "İyi",
    comment: "Kaliteli bir ürün.",
  },
  // Diğer yorumlar...
];
const HomePage = () => {
  return (
    <>
      {/*top image section*/}
      <div className="w-full h-[50vh] sm:h-full">
        <img
          src={headerPicture}
          className="w-full h-full object-cover object-center "
          alt=""
        />
      </div>
      <Product />
      <BestSeller />

      <div className="w-full h-[50vh]">
        <img
          src={homePageBottomPic}
          className=" w-full h-full object-cover object-right"
          alt=""
        />
      </div>
      <section className="my-10">
        <h2 className="text-2xl font-bold text-center">
          Gerçek Müşteri Yorumları
        </h2>
        <CommentsSlider comments={comments} />
      </section>
      <BottomText />
    </>
  );
};

export default HomePage;
