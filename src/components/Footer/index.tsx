import { Link } from "react-router-dom";
import footerPic from "../../assets/images/LOGO_Beyaz.png";
import { FiPlus, FiMinus } from "react-icons/fi";
import { useState } from "react";

const Index = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };
  return (
    <>
      <div className="bg-custom-bg text-white flex p-4 md:p-0">
        <div className="container  mx-auto justify-center max-w-screen-xl mt-10">
          <div className="grid md:grid-cols-3">
            {/* OJS NUTRITION */}
            <div>
              <img src={footerPic} alt="OJS Nutrition" />
              <div
                onClick={() => toggleSection("nutrition")}
                className="md:hidden my-2 flex items-center cursor-pointer"
              >
                {openSection === "nutrition" ? <FiMinus /> : <FiPlus />}
                <span className="ml-2">OJS NUTRITION</span>
              </div>
              <ul
                className={`my-4 text-custom-gray font-normal ${
                  openSection === "nutrition" ? "block" : "hidden"
                } md:block`}
              >
                <li>
                  <Link to="/Contact">İletişim</Link>
                </li>
                <li>
                  <Link to="/AboutUs">Hakkımızda</Link>
                </li>
                <li>
                  <Link to="/AskedQuestion">Sıkça Sorulan Sorular</Link>
                </li>
                <li>
                  <Link to="#">KVKK</Link>
                </li>
                <li>
                  <Link to="#">Çalışma İlkelerimiz</Link>
                </li>
                <li>
                  <Link to="#">Satış Sözleşmesi</Link>
                </li>
                <li>
                  <Link to="#">Garanti ve İade Koşulları</Link>
                </li>
                <li>
                  <Link to="#">Gerçek Müşteri Yorumları</Link>
                </li>
                <li>
                  <Link to="#">Blog</Link>
                </li>
              </ul>
            </div>

            {/* Kategoriler */}
            <div>
              <div
                onClick={() => toggleSection("categories")}
                className="my-2 flex items-center cursor-pointer md:cursor-default"
              >
                {openSection === "categories" ? (
                  <FiMinus className="md:hidden" />
                ) : (
                  <FiPlus className="md:hidden" />
                )}
                <div className="ml-2 md:ml-0">Kategoriler</div>
              </div>
              <ul
                className={`my-4 text-custom-gray font-normal ${
                  openSection === "categories" ? "block" : "hidden"
                } md:block`}
              >
                <li>
                  <Link to="/Protein">Protein</Link>
                </li>
                <li>
                  <Link to="/SportsFood">Spor Gıdaları</Link>
                </li>
                <li>
                  <Link to="/Health">Sağlık</Link>
                </li>
                <li>
                  <Link to="/Food">Gıda</Link>
                </li>
                <li>
                  <Link to="/Vitamins">Vitamin</Link>
                </li>
                <li>
                  <Link to="/AllProduct">Tüm Ürünler</Link>
                </li>
                <li>
                  <Link to="#">Paketler</Link>
                </li>
                <li>
                  <Link to="#">Lansmana Özel Fırsatlar</Link>
                </li>
              </ul>
            </div>

            {/* Popüler Ürünler */}
            <div>
              <div
                onClick={() => toggleSection("popularProducts")}
                className=" my-2 flex items-center cursor-pointer md:cursor-default"
              >
                {openSection === "popularProducts" ? (
                  <FiMinus className="md:hidden" />
                ) : (
                  <FiPlus className="md:hidden" />
                )}
                <span className="ml-2 md:ml-0">Popüler Ürünler</span>
              </div>
              <ul
                className={`my-4 text-custom-gray font-normal ${
                  openSection === "popularProducts" ? "block" : "hidden"
                } md:block`}
              >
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
          <div className="mt-5 ">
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
