import photo1 from "../../../assets/images/Sertificates/link1.png";
import photo2 from "../../../assets/images/Sertificates/link2.png";
import photo3 from "../../../assets/images/Sertificates/link3.png";
import photo4 from "../../../assets/images/Sertificates/link4.png";
import photo5 from "../../../assets/images/Sertificates/link5.png";
import photo6 from "../../../assets/images/Sertificates/link6.png";
const imageList = [photo1, photo2, photo3, photo4, photo5, photo6];
const Sertificates = () => {
  return (
    <div className="container mx-auto max-w-screen-xl my-100">
      <h3 className="font-bold text-3xl my-5">Sertifikalarımız</h3>
      <div className="flex flex-wrap ">
        {imageList.map((image, index) => (
          <img src={image} key={index} alt="" />
        ))}
      </div>
    </div>
  );
};

export default Sertificates;
