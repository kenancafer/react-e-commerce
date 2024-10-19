import { IoStar } from "react-icons/io5";
import footerPic from "../../assets/images/LOGO_Beyaz.png";
import { FiPlus } from "react-icons/fi";
import { useState } from "react";

const Index = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleBtn = () => {
    setIsOpen(!toggleBtn);
  };
  return (
    <>
      <div className=" bg-custom-bg text-white flex">
        <div className=" container mx-auto justify-center max-w-screen-xl ">
          <div className="grid grid-cols-1  md:grid-cols-2 my-4 mx-5 mb-100 ">
            <div>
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
            <div>
              <span className=" font-light text-lg md:text-2xl leading-[37.5px]">
                200.000'den fazla ürün yorumumuza dayanarak,
                <br /> ürünlerimizi seveceğinize eminiz. Eğer herhangi
                <br /> bir sebeple memnun kalmazsan, bizimle iletişime
                <br />
                geçtiğinde çözüme kavuşturacağız.
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3">
            <div>
              <img src={footerPic} alt="" />
              <div
                className={`md:hidden my-4 flex items-center cursor-pointer`}
                onClick={toggleBtn}
              >
                <FiPlus />
                OJS NUTRITION
              </div>

              {isOpen && (
                <ul className="my-4 text-custom-gray font-normal hidden md:block ">
                  <li>
                    <a href="#">iletişim</a>
                  </li>
                  <li>
                    <a href="#">Hakkımızda</a>
                  </li>
                  <li>
                    <a href="#">Sıkça Sorulan Sorular</a>
                  </li>
                  <li>
                    <a href="#">KVKK</a>
                  </li>
                  <li>
                    <a href="#">Çalışma İlkelerimiz</a>
                  </li>
                  <li>
                    <a href="#">Satış Sözleşmesi</a>
                  </li>
                  <li>
                    <a href="#">Garanti ve İade Koşulları</a>
                  </li>
                  <li>
                    <a href="#">Gerçek Müşteri Yorumları</a>
                  </li>
                  <li>
                    <a href="#">Blog</a>
                  </li>
                </ul>
              )}
            </div>
            <div>
              <div className="mb-4 md:mb-0" onClick={toggleBtn}>
                <span className="flex items-center cursor-pointer">
                  <FiPlus className="md:hidden" />
                  Kategoriler
                </span>
              </div>
              <ul className="my-2 text-custom-gray font-normal hidden md:block">
                <li>
                  <a href="#">Protein</a>
                </li>
                <li>
                  <a href="#">Spor Gıdaları</a>
                </li>
                <li>
                  <a href="#">Sağlık</a>
                </li>
                <li>
                  <a href="#">Gıda</a>
                </li>
                <li>
                  <a href="#">Vitamin</a>
                </li>
                <li>
                  <a href="#">Aksesuar</a>
                </li>
                <li>
                  <a href="#">Tüm Ürünler</a>
                </li>
                <li>
                  <a href="#">Paketler</a>
                </li>
                <li>
                  <a href="#">Lansmana Özel Fırsatlar</a>
                </li>
              </ul>
            </div>
            <div>
              <span
                className="flex items-center cursor-pointer"
                onClick={toggleBtn}
              >
                <FiPlus className="md:hidden" />
                Popüler Ürünler
              </span>
              <ul className="my-2 text-custom-gray font-normal hidden md:block">
                <li>
                  <a href="#">Whey Protein</a>
                </li>
                <li>
                  <a href="#">Cream of Rice</a>
                </li>
                <li>
                  <a href="#">Creatine</a>
                </li>
                <li>
                  <a href="#">BCAA++</a>
                </li>
                <li>
                  <a href="#">Pre-Workout</a>
                </li>
                <li>
                  <a href="#">Fitness Paketi</a>
                </li>
                <li>
                  <a href="#">Collagen</a>
                </li>
                <li>
                  <a href="#">Günlük Vitamin Paketi</a>
                </li>
                <li>
                  <a href="#">Zma</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-5">
            <span className="text-custom-gray">
              Copyright © - Tüm Hakları Saklıdır.
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
