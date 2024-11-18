import { CiFaceSmile } from "react-icons/ci";
import { MdSecurity } from "react-icons/md";
import InfoItem from "./InfoItem";
import { BsBoxSeam } from "react-icons/bs";

const InfoSection = () => (
  <div className="container mx-auto flex justify-around text-gray-700">
    <InfoItem
      icon={<BsBoxSeam size={20} />}
      text="AYNI GÜN KARGO"
      detail="16:00'DAN ÖNCE"
    />
    <InfoItem
      icon={<CiFaceSmile size={20} />}
      text="ÜCRETSİZ KARGO"
      detail="100 TL ÜSTÜ SİPARİŞLER"
    />
    <InfoItem
      icon={<MdSecurity size={20} />}
      text="GÜVENLİ ALIŞVERİŞ"
      detail="1.000.000+ MUTLU MÜŞTERİ"
    />
  </div>
);

export default InfoSection;
