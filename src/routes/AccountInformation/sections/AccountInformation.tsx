import React from "react";
import { useUserStore } from "../../../store/userStore";
const AccountInformation = () => {
  const { email, lastName, firstName } = useUserStore();
  return (
    <div className="space-y-5">
      <div className="mb-3 text-2xl font-medium">Hesap Bilgilerim</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* İsim Soyisim Girişi */}
        <div>
          <label htmlFor="name" className="block mb-1">
            *Ad
          </label>
          <input
            type="text"
            readOnly
            id="name"
            placeholder={firstName || ""}
            className="w-full bg-gray-100  p-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="surname" className="block mb-1">
            *Soyad
          </label>
          <input
            type="text"
            readOnly
            id="surname"
            placeholder={lastName || ""}
            className="w-full p-4 bg-gray-100  border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <label htmlFor="email" className="block mb-1">
        Telefon
      </label>
      {/* Telefon Girişi */}
      <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
        {/* Bayrak ve Ülke Kodu */}
        <div className="flex items-center bg-gray-100 px-3 p-4">
          <img
            src="https://flagcdn.com/w40/tr.png"
            alt="TR"
            className="w-7 h-5 mr-2"
          />
          <span className="text-gray-700 ml-2">+90</span>
        </div>

        {/* Telefon Girişi */}
        <input
          type="tel"
          className="flex-grow p-4 focus:outline-none bg-gray-100"
          placeholder="Telefon Numaranız"
        />
      </div>

      <div>
        {/* E-posta Girişi */}
        <label htmlFor="email" className="block mb-1">
          *E-posta
        </label>
        <input
          type="email"
          readOnly
          id="email"
          placeholder={email || ""}
          className="w-full p-4 bg-gray-100 border border-gray-300 rounded "
        />
      </div>
      {/* Gönder Butonu */}
      <div className="mt-4 text-center">
        <button className=" p-4 bg-black text-white rounded ">KAYDET</button>
      </div>
    </div>
  );
};

export default AccountInformation;
