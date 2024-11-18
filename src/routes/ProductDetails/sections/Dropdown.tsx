import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import { protuctDetail } from "../../../hooks/types";

const MenuDropdown = () => {
  const { data: productData } = useLoaderData() as { data: protuctDetail };
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleDropdown = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
    // console.log(index);
  };

  return (
    <>
      <div className="border-b border-slate-200">
        <button
          onClick={() => toggleDropdown(1)}
          className="w-full flex justify-between items-center py-5 text-slate-800"
        >
          <span>ÖZELLİKLER</span>
          <span className={`text-slate-800 transition-transform duration-300 `}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-4 h-4"
            >
              <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
            </svg>
          </span>
        </button>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            openIndex === 1 ? "max-h-screen" : "max-h-0"
          }`}
        >
          <div className="pb-5 text-sm text-slate-500">{}</div>
        </div>
      </div>

      <div className="border-b border-slate-200">
        <button
          onClick={() => toggleDropdown(2)}
          className="w-full flex justify-between items-center py-5 text-slate-800"
        >
          <span>MENÜ İÇERİĞİ</span>
          <span className={`text-slate-800 transition-transform duration-300 `}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-4 h-4"
            >
              <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
            </svg>
          </span>
        </button>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            openIndex === 2 ? "max-h-screen" : "max-h-0"
          }`}
        >
          <div className="pb-5 text-sm text-slate-500">
            {productData.explanation.description}
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200">
        <button
          onClick={() => toggleDropdown(3)}
          className="w-full flex justify-between items-center py-5 text-slate-800"
        >
          <span>KULLANIM ŞEKLİ</span>
          <span className={`text-slate-800 transition-transform duration-300 `}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-4 h-4"
            >
              <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
            </svg>
          </span>
        </button>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            openIndex === 3 ? "max-h-screen" : "max-h-0"
          }`}
        >
          <div className="pb-5 text-sm text-slate-500">
            {productData.explanation.usage}
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuDropdown;
