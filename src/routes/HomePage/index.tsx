import headerPicture from "../../assets/images/homepage-pic.jpeg";
// import footerPic from "../../assets/images/LOGO_Beyaz.png";
import homePageBottomPic from "../../assets/images/homepage-bottom.png";

import { Product, BestSeller } from "./root";
import BottomText from "./sections/BottomText";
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
      {/* <div className="relative group"> */}
      <div className="w-full h-[50vh]">
        <img
          src={homePageBottomPic}
          className=" w-full h-full object-cover object-right"
          alt=""
        />
      </div>
      <BottomText />
      {/* <img
          src={footerPic}
          alt=""
          className="w-[360px] h-[72] absolute top-40 bottom-50 left-60 right-0"
          // className="absolute "
        /> */}

      {/* </div> */}
    </>
  );
};

export default HomePage;
