import { Link } from "react-router-dom";
import logoSiyah from "../../assets/images/LOGO_Siyah.png";
import { useState } from "react";
import {
  TbCircleNumber1,
  TbCircleNumber1Filled,
  TbCircleNumber2,
  TbCircleNumber2Filled,
  TbCircleNumber3,
  TbCircleNumber3Filled,
} from "react-icons/tb";
import DeliveryAddress from "./sections/address";
import Cargo from "./sections/cargo";
import Payment from "./sections/payment";
import PaymentPageProducts from "./sections/paymentProducts";
import { useUserStore } from "../../store/userStore";
const Index = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1);
  const { firstName, lastName, email } = useUserStore();
  const toggleDropdown = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="lg:flex ">
        <div className="lg:w-1/2 flex flex-col">
          <div className=" flex items-center justify-between p-4 mx-100 p-10">
            <Link to={"/"}>
              <img src={logoSiyah} alt="Logo" />
            </Link>
            <div className="text-right">
              <div className="font-bold lg:text-xl text-sm">
                {firstName?.toUpperCase()}
                {lastName?.toUpperCase()}
              </div>
              <div className="lg:text-lg text-sm ml-5">{email}</div>
            </div>
          </div>
          <div className="flex-grow mt-10 mx-100 p-10">
            <div className="border-b border-slate-200">
              <button
                onClick={() => toggleDropdown(1)}
                className="w-full flex justify-between items-center py-5 text-slate-800"
              >
                <span className="font-bold flex items-center">
                  {openIndex === 1 ? (
                    <TbCircleNumber1Filled size={40} />
                  ) : (
                    <TbCircleNumber1 size={40} className="text-slate-400" />
                  )}
                  <span
                    className={`ml-2 text-xl ${
                      openIndex === 1
                        ? "font-medium text-lg"
                        : "font-normal text-base text-slate-500"
                    }`}
                  >
                    ADRES
                  </span>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === 1 ? "max-h-screen" : "max-h-0"
                }`}
              >
                <div className="pb-5 text-sm text-slate-500">
                  <DeliveryAddress toggleDropdown={toggleDropdown} />
                </div>
              </div>
            </div>
            <div className="border-b border-slate-200">
              <button
                onClick={() => toggleDropdown(2)}
                className="w-full flex justify-between items-center py-5 text-slate-800"
              >
                <span className="font-bold flex items-center">
                  {openIndex === 2 ? (
                    <TbCircleNumber2Filled size={40} />
                  ) : (
                    <TbCircleNumber2 size={40} className="text-slate-400" />
                  )}
                  <span
                    className={`ml-2 text-lg ${
                      openIndex === 2
                        ? "font-medium text-lg"
                        : "font-normal text-base text-slate-500"
                    }`}
                  >
                    KARGO
                  </span>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === 2 ? "max-h-screen" : "max-h-0"
                }`}
              >
                <div className="pb-5 text-sm text-slate-500">
                  <Cargo toggleDropdown={toggleDropdown} />
                </div>
              </div>
            </div>
            <div className="border-b border-slate-200">
              <button
                onClick={() => toggleDropdown(3)}
                className="w-full flex justify-between items-center py-5 text-slate-800"
              >
                <span className="font-bold flex items-center">
                  {openIndex === 3 ? (
                    <TbCircleNumber3Filled size={40} />
                  ) : (
                    <TbCircleNumber3 size={40} className="text-slate-400" />
                  )}
                  <span
                    className={`ml-2 text-lg ${
                      openIndex === 3
                        ? "font-medium text-lg "
                        : "font-normal text-base text-slate-500"
                    }`}
                  >
                    ÖDEME
                  </span>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === 3 ? "max-h-screen" : "max-h-0"
                }`}
              >
                <div className="pb-5 text-sm text-slate-500">
                  <Payment />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 bg-slate-200 h-screen">
          <PaymentPageProducts />
        </div>
      </div>
    </>
  );
};

export default Index;
