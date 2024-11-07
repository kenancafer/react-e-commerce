import { Link } from "react-router-dom";

const Index = () => {
  return (
    <>
      <div className="container mx-auto  max-w-screen-xl my-5">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 mb-5  md:text-left md:mb-0 md:col-span-2">
            <div className="text-3xl font-bold">Hesabım</div>
            <div className="flex space-x-5 md:block">
              <Link to={"#"}>
                <div className="text-lg font-medium mt-3">Hesap Bilgilerim</div>
              </Link>
              <Link to={"#"}>
                <div className="text-lg font-medium mt-3">Siparişlerim</div>
              </Link>
              <Link to={"#"}>
                <div className="text-lg font-medium mt-3">Adreslerim</div>
              </Link>
            </div>
          </div>
          <div className="col-span-10">
            <div className="mb-3 text-2xl font-medium">Hesap Bilgilerim</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* İsim Soyisim Girişi */}
              <div>
                <label htmlFor="name" className="block mb-1">
                  *Ad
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
                  *Soyad
                </label>
                <input
                  type="text"
                  id="surname"
                  placeholder=" Soyisim"
                  className="w-full p-4 bg-gray-100  border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <label htmlFor="email" className="block mb-1">
              Telefon
            </label>
            {/* Telefon Girişi */}
            <div className="flex items-center mt-3 border border-gray-300 rounded-md overflow-hidden">
              {/* Ülke kodu dropdown */}
              <select className="border-none bg-gray-100 text-gray-700 p-4">
                <option value="+90">TR +90</option>
                <option value="+1">US +1</option>
                <option value="+49">DE +49</option>
              </select>

              {/* Telefon numarası girişi */}
              <input
                type="tel"
                className="flex-grow border-none p-2 focus:outline-none"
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
                placeholder="kenan@gmail.com"
                className="w-full p-4 bg-gray-100 border border-gray-300 rounded "
              />
            </div>
            {/* Gönder Butonu */}
            <div className="mt-4 text-center">
              <button className=" p-6 bg-black text-white py-2 rounded hover:bg-blue-600 transition duration-200">
                KAYDET
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
