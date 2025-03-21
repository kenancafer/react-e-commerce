import { useState } from "react";
import AccountInformation from "./sections/AccountInformation";
import Address from "./sections/Address";
import Orders from "./sections/Orders";

const Index = () => {
  const [activeTab, setActiveTab] = useState("Hesap Bilgileri");
  return (
    <>
      <div className="container mx-auto  max-w-screen-xl my-5">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 mb-5  md:text-left md:mb-0 md:col-span-2">
            <div className="text-3xl font-bold">Hesabım</div>
            <div className="flex md:block">
              <div
                className={`text-lg font-medium mt-3 cursor-pointer inline-block ${
                  activeTab === "Hesap Bilgileri"
                    ? "border-b  border-gray-500"
                    : "text-black"
                }`}
                onClick={() => setActiveTab("Hesap Bilgileri")}
              >
                Hesap Bilgilerim
              </div>
              <div
                className={`text-lg font-medium mt-3 cursor-pointer inline-block ${
                  activeTab === "Siparişlerim"
                    ? "border-b border-gray-500"
                    : "text-black"
                }`}
                onClick={() => setActiveTab("Siparişlerim")}
              >
                Siparişlerim
              </div>
              <div
                className={`text-lg font-medium mt-3 cursor-pointer inline-block ${
                  activeTab === "Adreslerim"
                    ? "border-b border-gray-500 "
                    : "text-black"
                }`}
                onClick={() => setActiveTab("Adreslerim")}
              >
                Adreslerim
              </div>
            </div>
          </div>
          <div className="col-span-10">
            {activeTab === "Hesap Bilgileri" && <AccountInformation />}
            {activeTab === "Adreslerim" && <Address />}
            {activeTab === "Siparişlerim" && <Orders />}
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
