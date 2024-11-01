// SearchBar.tsx
const SearchBar: React.FC = () => (
  <div className="flex w-full md:w-auto bg-gray-500 rounded-lg overflow-hidden">
    <input
      type="text"
      placeholder="Ürününüzü arayın.."
      className="w-full p-2 text-black border-2 border-gray-400 rounded-l-lg focus:outline-none"
    />
    <button className="bg-gray-400 text-white px-4 flex items-center justify-center">
      Ara
    </button>
  </div>
);

export default SearchBar;
