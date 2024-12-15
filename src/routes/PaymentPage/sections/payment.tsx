import { useState } from "react";
import MasterCardIMG from "../../../assets/images/Mastercard-logo.svg.png";
const Payment = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvc, setCvc] = useState("");
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 16) {
      setCardNumber(value);
    }
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 3) {
      setCvc(value);
    }
  };

  const handleExpiryMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 2) {
      setExpiryMonth(value);
    }
  };

  const handleExpiryYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 2) {
      setExpiryYear(value);
    }
  };
  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg">
      <div className="mb-4">
        <input
          type="number"
          id="cardNumber"
          value={cardNumber}
          onChange={handleCardNumberChange}
          placeholder="Kart Numarası"
          className="w-full mt-2 p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4">
        <input
          type="text"
          id="cardName"
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
          placeholder="Kart Üzerindeki İsim"
          className="w-full mt-2 p-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mb-4 flex space-x-4">
        <div className="w-1/2">
          <input
            type="text"
            id="expiryMonth"
            value={expiryMonth}
            onChange={handleExpiryMonthChange}
            maxLength={2}
            placeholder="MM"
            className="w-full mt-2 p-2 border border-gray-300 rounded"
          />
        </div>
        <div className="w-1/2">
          <input
            type="text"
            id="expiryYear"
            placeholder="YY"
            value={expiryYear}
            onChange={handleExpiryYearChange}
            maxLength={2}
            className="w-full mt-2 p-2 border border-gray-300 rounded"
          />
        </div>
      </div>

      <div className="mb-4">
        <input
          type="number"
          id="cvc"
          placeholder="CVC"
          value={cvc}
          onChange={handleCvcChange}
          maxLength={3}
          className="w-full mt-2 p-2 border border-gray-300 rounded"
        />
      </div>
      <div className="flex items-center justify-center">
        Kartımı <img src={MasterCardIMG} className="w-[35px] mx-2" alt="" />{" "}
        altyapısında saklamak istiyorum.
      </div>
      <button className="w-full bg-black text-white py-4 rounded mt-4 ">
        Ödeme Yap
      </button>
    </div>
  );
};

export default Payment;
