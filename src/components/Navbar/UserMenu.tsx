import { useState } from "react";
import { BsCaretDownFill } from "react-icons/bs";
import { FaUser } from "react-icons/fa";

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="relative">
      <button
        className="flex items-center bg-white p-2 border border-gray-600 rounded"
        onClick={toggleMenu} // Menü açma/kapama fonksiyonu
      >
        <FaUser size={30} className="text-gray-600" />
        <span className="ml-2 text-gray-600">HESAP</span>
        <BsCaretDownFill size={20} className="mx-2" />
      </button>

      {/* Dropdown Menü */}
      {isOpen && (
        <div className="absolute top-12 right-0 translate-y-0 mt-2 w-48 bg-white border rounded shadow-lg z-50">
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
            Giriş Yap
          </a>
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
