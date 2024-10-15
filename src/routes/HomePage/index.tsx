import headerPicture from "../../assets/images/homepage-pic.jpeg";
// import footerPic from "../../assets/images/LOGO_Beyaz.png";
import homePageBottomPic from "../../assets/images/homepage-bottom.png";

import { Footer, Product, BestSeller } from "../../root";
const HomePage = () => {
  return (
    <>
      {/*top image section*/}
      <div>
        <img src={headerPicture} className="w-full" alt="" />
      </div>
      <Product />
      <BestSeller />
      <div className="relative group">
        <img src={homePageBottomPic} className="w-full " alt="" />
        {/* <img
          src={footerPic}
          alt=""
          className="w-[360px] h-[72] absolute top-40 bottom-50 left-60 right-0"
          // className="absolute "
        /> */}
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
