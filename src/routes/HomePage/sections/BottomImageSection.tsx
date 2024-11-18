import React from "react";
import homePageBottomPic from "../../../assets/images/homepage-bottom.png";

const BottomImageSection = () => {
  return (
    <>
      <div className="w-full h-[50vh]">
        <img
          src={homePageBottomPic}
          className=" w-full h-full object-cover object-right"
          alt=""
        />
      </div>
    </>
  );
};

export default BottomImageSection;
