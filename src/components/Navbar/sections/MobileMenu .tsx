// MobileMenu.tsx
import { Link } from "react-router-dom";

interface MobileMenuProps {
  isOpen: boolean;
  toggleMenu: () => void;
  navLinks: { name: string; to: string }[];
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  toggleMenu,
  navLinks,
}) => (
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
    <nav className="p-4 bg-white">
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
      <a className="block p-2 text-black font-medium">MÜŞTERİ YORUMLARI</a>
      <a className="block p-2 text-black font-medium">İLETİŞİM</a>
    </div>
  </div>
);

export default MobileMenu;
