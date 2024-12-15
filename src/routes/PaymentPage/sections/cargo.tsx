interface DeliveryAddressProps {
  toggleDropdown: (index: number) => void; // Prop olarak toggleDropdown
}
const Cargo: React.FC<DeliveryAddressProps> = ({ toggleDropdown }) => {
  const handleProceed = () => {
    toggleDropdown(3);
  };
  return (
    <button
      onClick={handleProceed}
      className={`bg-black text-white py-4 rounded w-full`}
    >
      Ödeme ile Devam Et
    </button>
  );
};

export default Cargo;
