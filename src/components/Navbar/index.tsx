import { CiFaceSmile } from "react-icons/ci";
import dark_logo from "../../assets/images/LOGO_Siyah.png";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { BsBoxSeam } from "react-icons/bs";
import { MdSecurity } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  return (
    <>
      <nav className="bg-white-600 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="md:hidden p-4">
            <button className="text-gray-500 focus:outline-none">
              <GiHamburgerMenu />
            </button>
          </div>
          {/* Logo */}
          <div className="flex justify-center mx-5 sm:justify-start w-full sm:w-auto">
            <a href="#">
              <img src={dark_logo} className="" alt="Logo" />
            </a>
          </div>

          {/* Search Bar and User Account and Cart */}
          <div className="flex items-center space-x-14">
            {/* Search Bar */}
            <div className={"flex justify-center hidden sm:block items-center"}>
              <div className="flex bg-gray-500 rounded-lg overflow-hidden ">
                <input
                  type="text"
                  placeholder="Aramak istediğiniz ürünü yazınız"
                  className="w-full p-2 text-black border-2 border-gray-400 rounded-l-lg focus:outline-none"
                />
                <button className="bg-gray-400 text-white px-4 flex items-center justify-center">
                  Ara
                </button>
              </div>
            </div>
            {/* User Account */}
            <div className="flex hidden md:block items-center border-2 border-gray-400 p-3 rounded ">
              <div className="text-gray flex items-center space-x-1  cursor-pointer">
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
            {/* Sepet */}
            <div className="flex justify-center items-center ">
              <div className="bg-gray-400 p-3 rounded">
                <div className="px-5 flex items-center">
                  <FaShoppingCart className="h-5 text-white" />
                  <span className="ml-2 text-white hidden md:block">Sepet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="bg-black text-white py-3 hidden md:block">
        <div className="container  mx-auto text-center flex justify-between md:px-10">
          <a href="#" className="text-sm md:text-base">
            PROTEİN
          </a>
          <a href="#" className="text-sm md:text-base">
            SPOR GIDALARI
          </a>
          <a href="#" className="text-sm md:text-base">
            SAĞLIK
          </a>
          <a href="#" className="text-sm md:text-base">
            GIDA
          </a>
          <a href="#" className="text-sm md:text-base">
            VİTAMİN
          </a>
          <a href="#" className="text-sm md:text-base">
            TÜM ÜRÜNLER
          </a>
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
