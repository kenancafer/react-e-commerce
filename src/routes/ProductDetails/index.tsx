import Comments from "../../components/Comments/comments";
import { BestSeller } from "../HomePage/root";
import MenuDropdown from "./sections/Drowdown";
import IconSide from "./sections/IconSide";
import IncreaseDecreaseBtn from "./sections/IncreaseDecreaseBtn";
import LastSeenProducts from "./sections/LastSeenProducts";

const Index = () => {
  return (
    <>
      <div className="max-w-screen-lg mx-auto">
        <div className="grid grid-cols-12 p-4 gap-4 ">
          <div className="col-span-6">
            <img
              src="https://s3-alpha-sig.figma.com/img/9082/4d0d/c93a810b179e49b1b092f231efc186ee?Expires=1730678400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=NSlr5RdfgRwYSFwutPmF7qbNHEwW6nszyw33GA2N2TCRjAPevaM5DcFb8vw4Ow3i3VTaHN5shPUARNgInaOx8-MoY3pzha~SMZf-A7wud6hYqFLuD2NTHrF7KZ8pKhoP64WRaqtW9I0XJITr49kFzXBy9Tv~x6T1Nb-Yr8XF1j~Zu2Ek20TuqS6X6YJ~IE5b1nx91VUgf3N9Uul2O7Rkt70w4oCOY~ujBCJdQ4LDayi8GoJYC0YPWRfrHzHvYScbGqt4nhgjowAaXJ98J~Zoy2hMq6Sat3GUIyOSgLTZ8WZOC2bGFi27nhyuOhrSjsGelUgF1H9zfZtON6M7xBVO~w__"
              alt=""
            />
          </div>
          <div className="col-span-6">
            <div>
              <h1 className="text-2xl text-bold">WHEY PROTEIN</h1>
              <div>EN ÇOK TERCİH EDİLEN PROTEİN TAKVİYESİ</div>
              <span>yıldız + 10869 Yorum</span>
            </div>
            <div>
              <h3>Aroma:</h3>
              <div>seçenekler burada olacak</div>
              <h3>boyut:</h3>
              <div>boyut burada olacak</div>
            </div>
            <div className="flex justify-between my-4">
              <span className="text-3xl font-bold">349 TL</span>
              <span className="text-lg">34.31TL bölü Servis</span>
            </div>
            <IncreaseDecreaseBtn />
            <IconSide />
            <MenuDropdown />
          </div>
        </div>
        <LastSeenProducts />
        <Comments />
        <BestSeller />
      </div>
    </>
  );
};

export default Index;
