const SearchBar = () => (
  <div className="flex bg-gray-200 rounded-lg overflow-hidden">
    <input
      type="text"
      placeholder="Ürününüzü arayın.."
      className="p-2 text-gray-800 border-2 rounded-l-lg focus:outline-none"
    />
    <button className="bg-gray-400 text-white px-4">Ara</button>
  </div>
);
export default SearchBar;
