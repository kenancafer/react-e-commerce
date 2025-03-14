import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/userStore";

interface RegisterPayload {
  email: string;
  password: string;
  password2: string;
  api_key: string;
  first_name: string;
  last_name: string;
}

const LoginRegister = () => {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerFirstName, setRegisterFirstName] = useState("");
  const [registerLastName, setRegisterLastName] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerPassword2, setRegisterPassword2] = useState("");
  const navigate = useNavigate();
  const { firstName } = useUserStore();

  // useEffect(() => {
  //   const token = localStorage.getItem("accessToken");

  //   if (token) {
  //     const decodedToken = decodeToken(token);
  //     console.log("✅ Çözümlenmiş Token:", decodedToken);

  //     if (!decodedToken) {
  //       console.log("🚨 Token çözümlenemedi, çıkış yapılıyor...");
  //       logout();
  //       return;
  //     }

  //     const expTime = decodedToken.exp * 1000;
  //     const currentTime = Date.now();

  //     if (currentTime >= expTime) {
  //       console.log("🚨 Token süresi doldu, çıkış yapılıyor...");
  //       logout();
  //       navigate("/LoginRegister");
  //     } else {
  //       console.log(
  //         "🟢 Token geçerli. Kullanıcı bilgileri API'den çekilecek..."
  //       );

  //       fetch(
  //         "https://fe1111.projects.academy.onlyjs.com/api/v1/users/my-account",
  //         {
  //           headers: {
  //             Authorization: `Bearer ${token}`,
  //           },
  //         }
  //       )
  //         .then((res) => {
  //           console.log("🟡 API Yanıtı Status:", res.status);
  //           return res.json();
  //         })
  //         .then((data) => {
  //           console.log("✅ API Yanıtısdfsd:", data);

  //           if (data.first_name && data.last_name) {
  //             console.log(
  //               "🟢 Kullanıcı Bilgileri Alındı:",
  //               data.first_name,
  //               data.last_name
  //             );
  //             setUser({
  //               firstName: data.first_name,
  //               lastName: data.last_name,
  //             });
  //           } else {
  //             console.warn(
  //               "🚨 API'den gelen yanıtta first_name ve last_name bulunamadı."
  //             );
  //           }
  //         })
  //         .catch((err) =>
  //           console.error("❌ Kullanıcı bilgisi çekilemedi:", err)
  //         );

  //       setTimeout(() => {
  //         console.log("⏳ Token süresi doldu, otomatik çıkış yapıldı.");
  //         logout();
  //         navigate("/LoginRegister");
  //       }, expTime - currentTime);
  //     }
  //   }
  // }, []);
  const getUserData = async (accessToken: string) => {
    try {
      const response = await fetch(
        "https://fe1111.projects.academy.onlyjs.com/api/v1/users/my-account",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`API isteği başarısız: ${response.status}`);
      }
      const data = await response.json();
      if (data.data.first_name && data.data.last_name) {
        useUserStore.getState().setUser({
          firstName: data.data.first_name,
          lastName: data.data.last_name,
        });
      }
    } catch (error) {
      console.error("Veri çekilemedi:", error);
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const data = {
      username: loginEmail,
      password: loginPassword,
      api_key: "587685",
    };

    try {
      const response = await fetch(
        "https://fe1111.projects.academy.onlyjs.com/api/v1/auth/login",
        {
          method: "POST",
          body: JSON.stringify(data),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        console.error("API isteği başarısız:", response.status);
        const errorText = await response.text();
        console.error("API hata mesajı:", errorText);
        return;
      }

      const responseJson = await response.json();
      localStorage.setItem("accessToken", responseJson.access_token);
      localStorage.setItem("refreshToken", responseJson.refresh_token);
      getUserData(responseJson.access_token);
      // Ana sayfaya yönlendirelim
      navigate("/");
    } catch (error) {
      console.error("Bir hata oluştu:", error);
    }
    console.log(firstName);
  };
  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const data: RegisterPayload = {
      email: registerEmail,
      password: registerPassword,
      password2: registerPassword2,
      api_key: "587685",
      first_name: registerFirstName,
      last_name: registerLastName,
    };

    try {
      const response = await fetch(
        "https://fe1111.projects.academy.onlyjs.com/api/v1/auth/register",
        {
          method: "POST",
          body: JSON.stringify(data),
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!response.ok) {
        console.error("Kayıt işlemi başarısız:", response.status);
        return;
      }

      console.log("Kayıt başarılı!");
      setActiveTab("login");
    } catch (error) {
      console.error("Bir hata oluştu:", error);
    }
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

      {activeTab === "login" ? (
        <form className="space-y-6" onSubmit={handleLoginSubmit}>
          <div>
            <label htmlFor="username" className="block text-sm font-medium">
              *E-Posta
            </label>
            <input
              type="email"
              id="username"
              name="username"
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
              name="loginPassword"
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
                name="registerFirstName"
                className="p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                value={registerFirstName}
                onChange={(e) => setRegisterFirstName(e.target.value)}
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
                name="registerLastName"
                className="p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                value={registerLastName}
                onChange={(e) => setRegisterLastName(e.target.value)}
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
              name="registerEmail"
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
              name="registerPassword"
              id="registerPassword"
              className="w-full p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={registerPassword}
              onChange={(e) => setRegisterPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label
              htmlFor="registerPassword2"
              className="block text-sm font-medium"
            >
              *Şifre Tekrar
            </label>
            <input
              type="password"
              name="registerPassword2"
              id="registerPassword2"
              className="w-full p-2 border rounded bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={registerPassword2}
              onChange={(e) => setRegisterPassword2(e.target.value)}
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
