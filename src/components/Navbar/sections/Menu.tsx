// Menu.tsx
import { Link } from "react-router-dom";

const Menu: React.FC = () => {
  const proteinLinks = [
    { name: "PROTEİN", to: "/Protein" },
    { name: "SPOR GIDALARI", to: "/SportsFood" },
    { name: "SAĞLIK", to: "/Health" },
    { name: "GIDA", to: "/Food" },
    { name: "VİTAMİN", to: "/Vitamins" },
    { name: "TÜM ÜRÜNLER", to: "/AllProduct" },
  ];

  return (
    <div className="bg-black text-white py-3 hidden md:block">
      <div className="container mx-auto text-center flex justify-between md:px-10">
        {proteinLinks.map((link, index) => (
          <Link key={index} to={link.to} className="px-4 py-2">
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Menu;
