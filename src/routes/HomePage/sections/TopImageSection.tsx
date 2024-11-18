import headerPicture from "../../../assets/images/homepage-pic.jpeg";

const TopImageSection = () => {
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
    </>
  );
};

export default TopImageSection;
