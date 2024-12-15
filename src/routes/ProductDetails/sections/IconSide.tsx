import { AiOutlineSafety } from "react-icons/ai";
import { BsBoxSeam } from "react-icons/bs";
import { CiFaceSmile } from "react-icons/ci";
const IconSide = () => {
  return (
    <div className="flex items-center justify-evenly mt-5 ">
      <div className="flex items-center ">
        <BsBoxSeam size={30} className="mr-2" />

        <div className="flex flex-col text-center">
          <span>Aynı gün</span>
          <span>Ücretsiz Kargo</span>
        </div>
      </div>
      <div className="flex items-center ">
        <CiFaceSmile size={30} className="mr-2" />
        <div className="flex flex-col text-center">
          <span>750.000+</span>
          <span>Mutlu Müşteri</span>
        </div>
      </div>
      <div className="flex items-center ">
        <AiOutlineSafety size={30} className="mr-2" />

        <div className="flex flex-col text-center">
          <span>Memnuniyet</span>
          <span>Garantisi</span>
        </div>
      </div>
    </div>
  );
};

export default IconSide;
