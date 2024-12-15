import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price_info: {
    total_price: number;
    discounted_price?: number;
  };
  photo_src: string;
  slug: string;
  short_explanation: string;
}

const SearchBar: React.FC = () => {
  const [input, setInput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [results, setResults] = useState<Product[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const fetchData = async (value: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(
        "https://fe1111.projects.academy.onlyjs.com/api/v1/products?limit=85&offset=0"
      );
      const data = await response.json();
      const filteredData = data.data.results.filter((item: Product) =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      console.log(filteredData);

      setResults(filteredData);
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const debounce = (func: (...args: string[]) => void, delay: number) => {
    let timer: NodeJS.Timeout;
    return (...args: string[]) => {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  };

  const debounceFetch = useCallback(debounce(fetchData, 1000), []);

  const handleChange = (value: string) => {
    setInput(value);
    if (value) {
      setIsLoading(true);
      debounceFetch(value);
      setIsDropdownOpen(true);
    } else {
      setResults([]);
      setIsLoading(false);
      setIsDropdownOpen(false); // input boşsa kapat
    }
  };

  const handleResultClick = (slug: string) => {
    navigate(`/products/${slug}`);
    setIsDropdownOpen(false);
  };

  const handleOutsideClick = (e: MouseEvent) => {
    const searchInput = document.getElementById("search-input");
    const dropdown = document.getElementById("search-dropdown");
    if (
      searchInput &&
      !searchInput.contains(e.target as Node) &&
      dropdown &&
      !dropdown.contains(e.target as Node)
    ) {
      setIsDropdownOpen(false);
    }
  };

  useEffect(() => {
    setInput("");
    setResults([]);
  }, [location]);

  useEffect(() => {
    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  return (
    <div className="relative w-full md:w-auto">
      <div className="flex bg-gray-400 rounded-lg overflow-hidden ">
        <input
          id="search-input"
          type="text"
          onChange={(e) => handleChange(e.target.value)}
          value={input}
          placeholder="Aradığınız ürünü yazınız"
          className="p-2 w-full xl:w-[400px] flex-grow flex-grow focus:outline-none text-sm md:text-base border-2 border-gray-400 rounded-l-lg focus:outline-none"
        />
        <button className="bg-gray-500 text-white px-6 py-2 text-sm md:text-base font-thin">
          Ara
        </button>
      </div>

      {/* Arama sonuçları */}
      {input && isDropdownOpen && (
        <div
          id="search-dropdown"
          className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-b-lg shadow-lg max-h-[400px] overflow-auto z-10"
        >
          {isLoading ? (
            <div className="p-4 text-gray-500">Yükleniyor...</div>
          ) : results.length > 0 ? (
            results.map((item, index) => (
              <div
                className="flex items-center mb-1 border-b border-gray-200 shadow-sm cursor-pointer"
                onClick={() => handleResultClick(item.slug)}
                key={index}
              >
                <img
                  src={`https://fe1111.projects.academy.onlyjs.com${item.photo_src}`}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div key={item.id} className="p-2">
                  <div>{item.name}</div>
                  <div className="text-xs font-thin text-gray-400">
                    {item.short_explanation}
                  </div>
                </div>
                <div className="text-right ml-auto flex flex-col items-end mr-2">
                  {item.price_info.discounted_price ? (
                    <div className="flex flex-col items-end space-y-1">
                      <span className="text-red-600 text-xs line-through">
                        {item.price_info.total_price.toFixed(2)} TL
                      </span>
                      <span className="text-sm">
                        {item.price_info.discounted_price} TL
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm">
                      {item.price_info.total_price} TL
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-4 text-gray-500">Sonuç bulunamadı.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
