import { useState } from "react";
import { FaRegCreditCard } from "react-icons/fa";
import GeneralPart from "./sections/GeneralPart";
import Cargo from "./sections/Cargo";
import Products from "./sections/Products";
import ContactForm from "../ContactPage/ContactForm";

const Index = () => {
  const [activeTab, setActiveTab] = useState(0); // Aktif sekmeyi tutacak state

  const tabs = [
    { title: "Genel", content: <GeneralPart /> },
    { title: "Ürünler", content: <Products /> },
    { title: "Kargo", content: <Cargo /> },
  ];
  return (
    <div>
      <div className="max-w-2xl mx-auto p-4">
        {/* Sekme Başlıkları */}
        <div className="flex border-gray-300">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`py-2 px-4 border text-sm font-medium focus:outline-none transition-colors duration-200 ${
                activeTab === index
                  ? "border-b-2 border-gray-500 text-white-500"
                  : "text-gray-500 hover:text-gray-500"
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* Sekme İçeriği */}
        <div className="mt-4 p-4 border border-gray-300 rounded-md">
          <div className="flex items-center gap-2">
            <FaRegCreditCard />
            <h2 className="text-lg font-semibold">{tabs[activeTab].title}</h2>
          </div>
          <div className="mt-2 text-gray-600">{tabs[activeTab].content}</div>
        </div>
      </div>

      <div className="my-10">
        <ContactForm />
      </div>
    </div>
  );
};

export default Index;
