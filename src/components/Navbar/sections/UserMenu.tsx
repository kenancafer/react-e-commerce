import { useState, useEffect, useRef } from "react";
import { BsCaretDownFill } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useUserStore } from "../../../store/userStore";

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const { isAuthenticated, firstName, email, logout } = useUserStore();
  console.log(firstName, email);
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };
  const handleLogout = () => {
    logout(); // Zustand'daki logout fonksiyonunu çalıştır
    navigate("/LoginRegister"); // Kullanıcıyı login sayfasına yönlendir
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
        className="flex items-center bg-white py-2 px-4 ml-5 border border-gray-600 rounded"
        onClick={toggleMenu}
      >
        <FaUser size={30} className="text-gray-600" />
        <span className="ml-2 text-gray-600">
          {" "}
          {!firstName ? "HESAP" : firstName.toUpperCase()}
        </span>
        <BsCaretDownFill size={20} className="mx-2" />
      </button>

      {/* Dropdown Menü */}
      {isOpen && (
        <div className="absolute top-12 right-0 mt-2 w-48 bg-white border rounded shadow-lg z-50">
          {isAuthenticated && (
            <Link
              to="/AccountInformation"
              className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
            >
              Profil
            </Link>
          )}
          {}

          {isAuthenticated ? (
            <div
              onClick={handleLogout}
              className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
            >
              Çıkış Yap
            </div>
          ) : (
            <Link
              to="/LoginRegister"
              className="block px-4 py-2 text-gray-800 hover:bg-gray-200"
            >
              Giriş Yap
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default UserMenu;
