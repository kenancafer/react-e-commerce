import React from "react";

const Address = () => {
  return (
    <div className="mb-10 space-y-5">
      {/* Adres Başlığı*/}

      <div className="mb-3 text-2xl font-medium">Adreslerim</div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="Adres Başlığı" className="block mb-1">
            *Adres Başlığı
          </label>
          <input
            type="text"
            placeholder="ev, iş vb..."
            className="p-4 bg-gray-100 w-full border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Ad Soyad */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="Ad" className="block mb-1">
            *Ad
          </label>
          <input
            type="text"
            name="Ad"
            id=""
            className="p-4 bg-gray-100 border rounded w-full"
          />
        </div>
        <div>
          <label htmlFor="Ad" className="block mb-1">
            *Soyad
          </label>
          <input
            type="text"
            name="Soyad"
            id=""
            className="p-4 bg-gray-100 border rounded w-full"
          />
        </div>
      </div>
      {/* Adres*/}
      <div>
        <label htmlFor="Adres" className="block mb-1">
          *Adres
        </label>
        <input type="text" className="p-4 bg-gray-100 border rounded w-full" />
      </div>
      {/* Şehir İlçe*/}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="Ad" className="block mb-1">
            *Şehir
          </label>
          <input
            type="text"
            name="Ad"
            id=""
            className="p-4 bg-gray-100 border rounded w-full"
          />
        </div>
        <div>
          <label htmlFor="Ad" className="block mb-1">
            *İlçe
          </label>
          <input
            type="text"
            name="Soyad"
            id=""
            className="p-4 bg-gray-100 border rounded w-full"
          />
        </div>
      </div>
      {/*Telefon */}
      <div>
        <label htmlFor="Telefon" className="block mb-1">
          *Telefon
        </label>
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
        <div className="mt-10 text-right">
          <button className="bg-black p-4 rounded text-white">KAYDET</button>
        </div>
      </div>
    </div>
  );
};

export default Address;
