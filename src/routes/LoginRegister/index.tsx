import { useState } from "react";

const LoginRegister = () => {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  // Giriş formu için state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Kayıt formu için state
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerSurname, setRegisterSurname] = useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Giriş işlemleri burada yapılacak
    console.log("Giriş yapılıyor:", loginEmail, loginPassword);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Kayıt işlemleri burada yapılacak
    console.log(
      "Kayıt yapılıyor:",
      registerName,
      registerEmail,
      registerPassword
    );
  };

  return (
    <div className="max-w-lg mx-auto p-4 my-20">
      {/* Tab Başlıkları */}
      <div className="flex border-b mb-4">
        <button
          onClick={() => setActiveTab("login")}
          className={`flex-1 py-2 text-center ${
            activeTab === "login"
              ? "font-semibold border-b-2 border-blue-500"
              : "text-gray-500"
          }`}
        >
          Giriş Yap
        </button>
        <button
          onClick={() => setActiveTab("register")}
          className={`flex-1 py-2 text-center ${
            activeTab === "register"
              ? "font-semibold border-b-2 border-blue-500"
              : "text-gray-500"
          }`}
        >
          Üye Ol
        </button>
      </div>

      {/* Formlar */}
      {activeTab === "login" ? (
        <form className="space-y-6" onSubmit={handleLoginSubmit}>
          <div>
            <label htmlFor="loginEmail" className="block text-sm font-medium">
              *E-Posta
            </label>
            <input
              type="email"
              id="loginEmail"
              className="w-full p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label
              htmlFor="loginPassword"
              className="block text-sm font-medium"
            >
              *Şifre
            </label>
            <input
              type="password"
              id="loginPassword"
              className="w-full p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full p-2 bg-black text-white rounded hover:bg-gray-800 transition duration-200"
          >
            Giriş Yap
          </button>
        </form>
      ) : (
        <form className="space-y-6" onSubmit={handleRegisterSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="registerFirstName"
                className="block text-sm font-medium"
              >
                *Ad
              </label>
              <input
                type="text"
                id="registerFirstName"
                className="p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                htmlFor="registerLastName"
                className="block text-sm font-medium"
              >
                *Soyad
              </label>
              <input
                type="text"
                id="registerLastName"
                className="p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                value={registerSurname}
                onChange={(e) => setRegisterSurname(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="registerEmail"
              className="block text-sm font-medium"
            >
              *E-Posta
            </label>
            <input
              type="email"
              id="registerEmail"
              className="w-full p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={registerEmail}
              onChange={(e) => setRegisterEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label
              htmlFor="registerPassword"
              className="block text-sm font-medium"
            >
              *Şifre
            </label>
            <input
              type="password"
              id="registerPassword"
              className="w-full p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={registerPassword}
              onChange={(e) => setRegisterPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full p-2 bg-black text-white rounded hover:bg-gray-800 transition duration-200"
          >
            Üye Ol
          </button>
        </form>
      )}
    </div>
  );
};

export default LoginRegister;
