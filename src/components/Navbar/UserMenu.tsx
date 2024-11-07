import { useState, useEffect, useRef } from "react";
import { BsCaretDownFill } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsOpen(false); // Ekran boyutu küçükse dropdown'ı kapatma
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize); // Temizlik yap
    };
  }, []);
  useEffect(() => {
    setIsOpen(false);
  }, [location]);
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center bg-white p-2 border border-gray-600 rounded"
        onClick={toggleMenu}
      >
        <FaUser size={30} className="text-gray-600" />
        <span className="ml-2 text-gray-600">HESAP</span>
        <BsCaretDownFill size={20} className="mx-2" />
      </button>

      {/* Dropdown Menü */}
      {isOpen && (
        <div className="absolute top-12 right-0 mt-2 w-48 bg-white border rounded shadow-lg z-50">
          <a
            href="#"
            className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
          >
            Profil
          </a>
          <Link
            to="/LoginRegister"
            className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
          >
            Giriş Yap
          </Link>
          <a
            href="#"
            className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
          >
            Hesap Bilgileri
          </a>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
