import { CiFaceSmile } from "react-icons/ci";
import dark_logo from "../../assets/images/LOGO_Siyah.png";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { BsBoxSeam } from "react-icons/bs";
import { MdSecurity } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: "PROTEİN", href: "#" },
    { name: "SPOR GIDALARI", href: "#" },
    { name: "SAĞLIK", href: "#" },
    { name: "GIDA", href: "#" },
    { name: "VİTAMİN", href: "#" },
    { name: "TÜM ÜRÜNLER", href: "#" },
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
            <GiHamburgerMenu />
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
              <a
                key={index}
                href={link.href}
                className="block p-2 font-bold hover:bg-gray-200"
              >
                {link.name}
              </a>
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
            <a href="#">
              <img src={dark_logo} alt="Logo" />
            </a>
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

            {/* User Account */}
            <div className="flex hidden md:block items-center border-2 border-gray-400 p-3 rounded">
              <div className="text-gray flex items-center space-x-1 cursor-pointer">
                <FaUser className="w-8 h-5" />
                <span className="text-gray-600">HESAP</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </div>
            </div>

            {/* Sepet - Mobilde ve büyük ekranlarda gösterilecek */}
            <div className="bg-gray-400 p-3 rounded flex items-center hidden md:flex">
              <FaShoppingCart className="h-5 text-white" />
              <span className="ml-2 text-white hidden md:block">Sepet</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="bg-black text-white py-3 hidden md:block">
        <div className="container  mx-auto text-center flex justify-between md:px-10">
          {navLinks.map((link, index) => (
            <a key={index} href={link.href}>
              {link.name}
            </a>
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
