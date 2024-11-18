import { Link } from "react-router-dom";
import { useEffect } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  toggleMenu: () => void;
}

const navLinks = [
  { name: "PROTEİN", to: "/Protein" },
  { name: "SPOR GIDALARI", to: "/SportsFood" },
  { name: "SAĞLIK", to: "/Health" },
  { name: "GIDA", to: "/Food" },
  { name: "VİTAMİN", to: "/Vitamins" },
  { name: "TÜM ÜRÜNLER", to: "/AllProduct" },
];

const MobileMenu = ({ isOpen, toggleMenu }: MobileMenuProps) => {
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isOpen) {
        toggleMenu(); // Menüyü kapat
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen, toggleMenu]);

  return (
    <div
      className={`fixed top-0 left-0 h-full w-3/4 bg-gray-200 shadow-lg transform z-10 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } transition-transform duration-300`}
    >
      <button onClick={toggleMenu} className="absolute top-4 right-4">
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
      <nav className="p-4">
        {navLinks.map((link, index) => (
          <Link
            key={index}
            to={link.to}
            className="block p-2 hover:bg-gray-300"
            onClick={toggleMenu}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default MobileMenu;
