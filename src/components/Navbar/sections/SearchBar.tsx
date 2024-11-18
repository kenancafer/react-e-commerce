const SearchBar = () => (
  <div className="flex bg-gray-400 rounded-lg overflow-hidden w-full max-w-[400px]">
    <input
      type="text"
      placeholder="Aradığınız ürünü yazınız"
      className="p-2 border-2 border-gray-400 rounded-l-lg focus:outline-none w-full"
    />
    <button className="bg-gray-400 text-white w-[80px] h-[45px] sm:w-[70px] sm:h-[40px]">
      Ara
    </button>
  </div>
);
export default SearchBar;
