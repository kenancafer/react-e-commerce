import { useState } from "react";
import { Link } from "react-router-dom";
import dark_logo from "../../assets/images/LOGO_Siyah.png";
import { GiHamburgerMenu } from "react-icons/gi";
import SearchBar from "./sections/SearchBar";
import UserMenu from "./sections/UserMenu";
import MobileMenu from "./sections/MobileMenu";
import InfoSection from "./sections/InfoSection";
import Sepet from "./sections/Sepet";
import Menu from "./sections/Menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="bg-white z-10">
        <nav className="container p-4 flex items-center mx-auto justify-between max-w-screen-xl">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-500 md:hidden p-4"
          >
            <GiHamburgerMenu size={30} />
          </button>

          <Link to="/" className="mx-5 my-2">
            <img src={dark_logo} alt="Logo" className="w-auto h-9 max-w-none" />
          </Link>

          <div className="hidden md:flex items-center gap-4 ">
            <SearchBar />
            <UserMenu />
            <Sepet />
          </div>
          <div className="md:hidden">
            <Sepet />
          </div>
        </nav>
        <div className="md:hidden mb-2 ">
          <SearchBar />
        </div>
      </div>

      <MobileMenu isOpen={isOpen} toggleMenu={() => setIsOpen(!isOpen)} />

      <Menu />
      <div className="hidden md:flex bg-gray-100 p-4">
        <InfoSection />
      </div>
    </>
  );
};
export default Navbar;
