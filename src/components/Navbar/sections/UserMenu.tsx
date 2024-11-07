// UserMenu.tsx
import { FaUser } from "react-icons/fa";
import { useState } from "react";

const UserMenu: React.FC = () => {
  const [isOpenModal, setIsOpenModal] = useState(false); // Hesap modal durumu
  const toggleModal = () => setIsOpenModal(!isOpenModal); // Hesap modalını aç/kapa

  return (
    <div className="relative">
      <div
        className="hidden md:flex items-center p-2 bg-white cursor-pointer border border-gray-600 rounded"
        onClick={toggleModal}
      >
        <FaUser size={30} className="text-gray-600" />
        <span className="ml-2 text-gray-600">HESAP</span>
      </div>

      {/* Açılır Menü */}
      {isOpenModal && (
        <div className="absolute top-12 right-10 mt-2 w-48 bg-white border rounded shadow-lg z-50">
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
    </div>
  );
};

export default UserMenu;
