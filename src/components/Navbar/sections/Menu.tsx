import { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { Link } from "react-router-dom";
interface menuDataProps {
  id: number;
  name: string;
  slug: string;
  top_sellers: TopSellerProps[];
  children: MenuDataChildren[];
}
interface MenuDataChildren {
  id: number;
  name: string;
  slug: string;
  sub_children: SubChild[];
}
interface SubChild {
  id: string;
  name: string;
  slug: string;
}
interface TopSellerProps {
  id: number;
  name: string;
  slug: string;
  picture_src: string;
}
const Menu: React.FC = () => {
  const [menuData, setMenuData] = useState<menuDataProps[]>([]);
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com";
  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const response = await fetch(
          "https://fe1111.projects.academy.onlyjs.com/api/v1/categories"
        );
        const data = await response.json();
        setMenuData(data.data.data);
      } catch (error) {
        console.error("API çağrısı başarısız:", error);
      }
    };
    fetchMenuData();
  }, []);

  return (
    <div className="bg-black text-white py-3 hidden md:block">
      <div className="container mx-auto flex justify-center md:px-10 ">
        <div className="group relative flex items-center cursor-pointer py-2">
          <div className="flex xl:gap-20">
            {menuData.map((category) => (
              <div
                key={category.id}
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <Link to={""} className="px-4 py-2 flex items-center">
                  {category.name} <IoIosArrowDown className="ml-1" />
                </Link>
                {hoveredCategory === category.id && (
                  <div className="absolute z-50 flex w-[100%] left-[0%] top-[45px] bg-gray-100 py-1 px-4 text-gray-800 grid grid-cols-12 shadow-xl roundedé">
                    <div className="col-span-4 ">
                      <h3 className="text-lg p-4 font-bold text-center mt-5">
                        EN ÇOK SATANLAR{" "}
                      </h3>
                      <ul>
                        {category.top_sellers.map((seller) => (
                          <li
                            key={seller.id}
                            className="flex items-center p-2 "
                          >
                            <img
                              src={`${BASE_URL}${seller.picture_src}`}
                              alt={seller.name}
                              className="w-20 h-20 object-cover rounded-md"
                            />
                            <Link
                              to={`products/${seller.slug}`}
                              className="text-gray-800 font-medium hover:text-black ml-4"
                            >
                              {seller.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-8 ">
                      <div className="flex flex-wrap gap-5 p-4 my-5">
                        {category.children.map((child) => (
                          <div key={child.id}>
                            <h3 className="mb-2 font-medium text-lg text-black">
                              {child.name}
                            </h3>
                            {child.sub_children.map((child) => (
                              <Link
                                to={`products/${child.slug}`}
                                key={child.id}
                                className="block text-gray-600"
                              >
                                {" "}
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <Link to={"/AllProduct"} className=" flex items-center ml-20">
            TÜM ÜRÜNLER
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Menu;
