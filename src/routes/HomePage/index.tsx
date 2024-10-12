import headerPicture from "../../assets/images/homepage-pic.jpeg";
import homePageBottomPic from "../../assets/images/homepage-bottom.png";
import Bestseller from "./sections/BestSeller";
import Product from "./sections/Product";
const HomePage = () => {
  return (
    <>
      {/*top image section*/}
      <div>
        <img src={headerPicture} alt="" />
      </div>
      <Product />
      <Bestseller />
      <div>
        <img src={homePageBottomPic} alt="" />
      </div>
    </>
  );
};

export default HomePage;
