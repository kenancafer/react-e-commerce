import React from "react";

const ContactForm = () => {
  return (
    <div className="max-w-xl mx-auto p-4">
      <div className="my-10">
        <span className="text-sm">
          AŞAĞIDAKİ İLETİŞİM FORMUNDAN BİZE ULAŞABİLİRSİNİZ
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* İsim Soyisim Girişi */}
        <div>
          <label htmlFor="name" className="block mb-1">
            İsim
          </label>
          <input
            type="text"
            id="name"
            placeholder="İsim"
            className="w-full bg-gray-100  p-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="surname" className="block mb-1">
            Soyisim
          </label>
          <input
            type="text"
            id="surname"
            placeholder=" Soyisim"
            className="w-full p-4 bg-gray-100  border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div>
        {/* E-posta Girişi */}
        <label htmlFor="email" className="block mb-1">
          E-posta
        </label>
        <input
          type="email"
          id="email"
          placeholder="E-posta adresiniz"
          className="w-full p-4 bg-gray-100  border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      {/* Mesaj Girişi */}
      <div className="mt-4">
        <label htmlFor="message" className="block mb-1">
          Mesaj
        </label>
        <textarea
          id="message"
          placeholder="Mesajınızı buraya yazın..."
          className="w-full p-2 bg-gray-100 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={5}
        />
      </div>

      {/* Gönder Butonu */}
      <div className="mt-4 text-center">
        <button className=" p-6 bg-black text-white py-2 rounded hover:bg-blue-600 transition duration-200">
          GÖNDER
        </button>
      </div>
    </div>
  );
};

export default ContactForm;
