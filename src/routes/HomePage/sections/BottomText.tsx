import { IoStar } from "react-icons/io5";

const BottomText = () => {
  return (
    <>
      <div className="bg-custom-bg text-white flex ">
        <div className="container mx-auto justify-center max-w-screen-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 my-4  mb-100 ">
            <div className="p-4 md:p-0">
              <div className="flex text-yellow-400 my-5 items-center">
                <IoStar />
                <IoStar />
                <IoStar />
                <IoStar />
                <IoStar />
                <span className="text-white mx-2">(140.000+)</span>
              </div>
              <span className=" font-medium leading-[42px] md:text-3xl tracking-[1px]">
                LABORATUVAR TESTLİ ÜRÜNLER
                <br /> AYNI GÜN & ÜCRETSİZ KARGO
                <br /> MEMNUNİYET GARANTİSİ
              </span>
            </div>
            <div className="mt-10 p-4 md:p-0">
              <span className=" font-light text-lg md:text-2xl leading-[37.5px] ">
                200.000'den fazla ürün yorumumuza dayanarak,
                <br /> ürünlerimizi seveceğinize eminiz. Eğer herhangi
                <br /> bir sebeple memnun kalmazsan, bizimle iletişime
                <br />
                geçtiğinde çözüme kavuşturacağız.
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BottomText;
