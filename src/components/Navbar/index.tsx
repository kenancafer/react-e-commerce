import { CiFaceSmile } from "react-icons/ci";
import dark_logo from "../../assets/images/LOGO_Siyah.png";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { BsBoxSeam } from "react-icons/bs";
import { MdSecurity } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  const [isOpenModal, setIsOpenModal] = useState(false);
  const toggleModal = () => {
    setIsOpenModal(!isOpenModal);
  };

  const navLinks = [
    { name: "PROTEİN", to: "/Protein" },
    { name: "SPOR GIDALARI", to: "/SportsFood" },
    { name: "SAĞLIK", to: "/Health" },
    { name: "GIDA", to: "/Food" },
    { name: "VİTAMİN", to: "/Vitamins" },
    { name: "TÜM ÜRÜNLER", to: "/AllProduct" },
  ];

  return (
    <>
      <nav className="bg-white-600 p-4 flex">
        {/* Mobile Hamburger */}
        <div className="md:hidden p-4">
          <button
            onClick={toggleMenu}
            className="text-gray-500 focus:outline-none"
          >
            <GiHamburgerMenu size={30} />
          </button>
        </div>

        {/* Modal Açılır Menüsü */}
        <div
          className={`fixed top-0 left-0 h-[32rem] w-[25rem] bg-gray-200 shadow-lg z-50 transform ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out`}
        >
          <button className="absolute top-4 right-4" onClick={toggleMenu}>
            {/* Kapatma ikonu */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Linkler */}
          <nav className="p-4 bg-white ">
            {navLinks.map((link, index) => (
              <Link
                onClick={toggleMenu}
                key={index}
                to={link.to}
                className="block p-2 font-bold hover:bg-gray-200"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="p-4 bg-gray-200">
            <a className="block p-2 text-black font-medium">HESABIM</a>
            <a className="block p-2 text-black font-medium">
              MÜŞTERİ YORUMLARI
            </a>
            <a className="block p-2 text-black font-medium ">İLETİŞİM</a>
          </div>
        </div>

        {/* Logo*/}
        <div className="container mx-auto flex justify-between items-center flex-col md:flex-row">
          <div className="flex justify-center mx-5 my-2 w-full sm:w-auto ">
            <Link to="/">
              <img src={dark_logo} alt="Logo" />
            </Link>
          </div>

          {/* Arama Barı ve Kullanıcı Hesabı */}
          <div className="flex flex-col w-full md:flex-row md:w-auto items-center md:space-x-14">
            <div className="flex w-full md:w-auto bg-gray-500 rounded-lg overflow-hidden">
              <input
                type="text"
                placeholder="Ürününüzü arayın.."
                className="w-full p-2 text-black border-2 border-gray-400 rounded-l-lg focus:outline-none"
              />
              <button className="bg-gray-400 text-white px-4 flex items-center justify-center">
                Ara
              </button>
            </div>

            {/* Hesap Butonu */}
            <div
              className="hidden md:flex flex items-center p-2 bg-white cursor-pointer border border-gray-600 rounded"
              onClick={toggleModal}
            >
              <FaUser size={30} className=" text-gray-600" />
              <span className="ml-2 text-gray-600">HESAP</span>
            </div>

            {/* Açılır Menü */}
            {isOpenModal && (
              <div className="absolute top-12 right-10 translate-y-2 -translate-x-40  mt-2 w-48 bg-white border rounded shadow-lg z-50">
                <a
                  href="#"
                  className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
                >
                  Profil
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
                >
                  Ayarlar
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
                >
                  Çıkış
                </a>
              </div>
            )}

            {/* Sepet - Mobilde ve büyük ekranlarda gösterilecek */}
            <div className="relative">
              <div className="hidden md:flex bg-gray-400 p-3 rounded flex items-center ">
                <FaShoppingCart size={30} className="h-5 text-white" />
                <span className="ml-2 text-white hidden md:block">Sepet</span>
              </div>
              {/* Yuvarlak sayı */}
              <div className="hidden md:flex absolute top-5 right-15 transform translate-x-7 -translate-y-4 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                1
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="bg-black text-white py-3 hidden md:block">
        <div className="container  mx-auto text-center flex justify-between md:px-10">
          {navLinks.map((link, index) => (
            <Link key={index} to={link.to}>
              {link.name}
            </Link>
          ))}
        </div>
      </div>
      <div className=" hidden md:block my-2">
        <div className="container md:px-5 mt-2 flex justify-between items-center mx-auto space-x-6">
          <div className="flex items-center md:text-sm space-x-2">
            <BsBoxSeam className="w-10 h-10 lg:w-5 md:h-5" />

            <strong>AYNI GÜN KARGO</strong>
            <span>-</span>
            <span>16:00'DAN ÖNCEKİ SİPARİŞLERDE</span>
          </div>

          <div className="flex items-center  space-x-2 md:text-sm">
            <CiFaceSmile className="mx-2 w-10 h-10 lg:w-5 md:h-5" />
            <strong>ÜCRETSİZ KARGO</strong>
            <span>-</span>
            <span>100 TL ÜZERİ ALIŞVERİŞLERDE</span>
          </div>

          <div className="flex items-center space-x-2 md:text-sm ">
            <MdSecurity className="w-10 h-10 lg:w-5 md:h-5" />

            <strong>GÜVENLİ ALIŞVERİŞ</strong>
            <span>-</span>
            <span>1.000.000+ MUTLU MÜŞTERİ</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
