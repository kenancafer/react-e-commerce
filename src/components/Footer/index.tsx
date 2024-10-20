import { Link } from "react-router-dom";
import footerPic from "../../assets/images/LOGO_Beyaz.png";
import { FiPlus } from "react-icons/fi";

const Index = () => {
  // const [isOpen, setIsOpen] = useState(false);
  // const toggleBtn = () => {
  //   setIsOpen(!toggleBtn);
  // };
  return (
    <>
      <div className=" bg-custom-bg text-white flex">
        <div className=" container mx-auto justify-center max-w-screen-xl mt-10">
          <div className="grid md:grid-cols-3">
            <div>
              <img src={footerPic} alt="" />
              <div
                className={`md:hidden my-2
                   flex items-center cursor-pointer`}
              >
                <FiPlus />
                OJS NUTRITION
              </div>

              <ul className="my-4 text-custom-gray font-normal hidden md:block">
                <li>
                  <Link to="/Contact">iletişim</Link>
                </li>
                <li>
                  <Link to="/AboutUs">Hakkımızda</Link>
                </li>
                <li>
                  <Link to="#">Sıkça Sorulan Sorular</Link>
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
            <div>
              <div className="mb-4 md:mb-0">
                <span className="flex items-center cursor-pointer">
                  <FiPlus className="md:hidden" />
                  Kategoriler
                </span>
              </div>
              <ul className="my-2 text-custom-gray font-normal hidden md:block">
                <li>
                  <a href="/Protein">Protein</a>
                </li>
                <li>
                  <a href="/SportsFood">Spor Gıdaları</a>
                </li>
                <li>
                  <a href="/Health">Sağlık</a>
                </li>
                <li>
                  <a href="/Food">Gıda</a>
                </li>
                <li>
                  <a href="/Vitamins">Vitamin</a>
                </li>

                <li>
                  <a href="/AllProduct">Tüm Ürünler</a>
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
                // onClick={toggleBtn}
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
