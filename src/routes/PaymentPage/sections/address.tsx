import { useUserStore } from "../../../store/userStore";

interface DeliveryAddressProps {
  toggleDropdown: (index: number) => void;
}

const DeliveryAddress = ({ toggleDropdown }: DeliveryAddressProps) => {
  const {
    addresses,
    selectedIndex,
    editIndex,
    tempTitle,
    tempDetails,
    isAddingNew,
    handleAddNewAddress,
    handleSaveNewAddress,
    handleEditAddress,
    handleSaveEdit,
    handleProceed,
    setSelectedIndex,
    setTempTitle,
    setTempDetails,
    handleCancelNewAddress,
    handleCancelEdit,
  } = useUserStore();

  return (
    <div className="container mx-auto p-4 max-w-lg">
      <h1 className="text-xl font-bold mb-4">Teslimat Adresi</h1>

      <div className="space-y-4">
        {addresses.map((address, index) => (
          <div
            key={index}
            className={`border rounded-lg p-4 ${
              selectedIndex === index ? "border-blue-500" : "border-gray-300"
            }`}
          >
            {editIndex === index ? (
              <div className="space-y-2">
                {/* Düzenleme Modu */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Adres Başlığı
                  </label>
                  <input
                    type="text"
                    value={tempTitle}
                    onChange={(e) => setTempTitle(e.target.value)}
                    className="w-full border rounded p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Adres Detayı
                  </label>
                  <textarea
                    value={tempDetails}
                    onChange={(e) => setTempDetails(e.target.value)}
                    className="w-full border rounded p-2"
                    rows={3}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={handleCancelEdit}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    İptal
                  </button>
                  <button
                    onClick={() => handleSaveEdit(index)}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                  >
                    Kaydet
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                {/* Normal Görünüm */}
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="address"
                    checked={selectedIndex === index}
                    onChange={() => setSelectedIndex(index)}
                    className="accent-blue-500"
                  />
                  <div>
                    <div className="font-bold">{address.title}</div>
                    <div className="text-sm text-gray-500">
                      {address.details}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleEditAddress(index)}
                  className="text-blue-500"
                >
                  Düzenle
                </button>
              </div>
            )}
          </div>
        ))}

        {/* Yeni Adres Eklemek için Form */}
        {isAddingNew && (
          <div className="border rounded-lg p-4 space-y-2 border-blue-500">
            <div>
              <label className="block text-sm font-medium mb-1">
                Adres Başlığı
              </label>
              <input
                type="text"
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                className="w-full border rounded p-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Adres Detayı
              </label>
              <textarea
                value={tempDetails}
                onChange={(e) => setTempDetails(e.target.value)}
                className="w-full border rounded p-2"
                rows={3}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <button
                onClick={handleCancelNewAddress}
                className="text-gray-500 hover:text-gray-700"
              >
                İptal
              </button>
              <button
                onClick={handleSaveNewAddress}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Kaydet
              </button>
            </div>
          </div>
        )}
      </div>

      {!isAddingNew && (
        <div
          className="border rounded-lg p-4 mt-4 flex items-center space-x-2 cursor-pointer border border-blue-400 hover:border-blue-500"
          onClick={handleAddNewAddress}
        >
          <input
            type="radio"
            name="address"
            checked={false}
            disabled
            className="accent-blue-500 cursor-pointer"
          />
          <div className="text-blue-500 font-medium">Yeni Adres</div>
        </div>
      )}

      <div className="mt-6">
        <button
          onClick={() => handleProceed(toggleDropdown)}
          className={`bg-black text-white py-4 rounded w-full`}
        >
          Kargo ile Devam Et
        </button>
      </div>
    </div>
  );
};

export default DeliveryAddress;
