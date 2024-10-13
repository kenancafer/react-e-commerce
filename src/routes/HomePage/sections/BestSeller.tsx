import Card from "../../../components/ProductCard/Card";
const products = [
  {
    id: 1,
    image: "https://via.placeholder.com/150",
    name: "WHEY PROTEIN",
    desc: " çok iyi",
    rating: 4.5,
    reviews: 32,
    price: 99.99,
  },
  {
    id: 2,
    image: "https://via.placeholder.com/150",
    name: "FITNESS PAKETİ",
    desc: " çok iyi",
    rating: 3.8,
    reviews: 12,
    price: 49.99,
  },
  {
    id: 3,
    image: "https://via.placeholder.com/150",
    name: "GÜNLÜK VİTAMİN PAKETİ",
    desc: " çok iyi",
    rating: 5.0,
    reviews: 57,
    price: 199.99,
  },
  {
    id: 4,
    image: "https://via.placeholder.com/150",
    name: "PRE-WORKOUT SUPREME",
    desc: " çok iyi",
    rating: 4.0,
    reviews: 21,
    price: 79.99,
  },
  {
    id: 5,
    image: "https://via.placeholder.com/150",
    desc: " çok iyi",
    name: "CREAM OF RICE",
    rating: 4.0,
    reviews: 21,
    price: 79.99,
  },
  {
    id: 6,
    image: "https://via.placeholder.com/150",
    name: "CREATINE",
    desc: " çok iyi",
    rating: 4.0,
    reviews: 21,
    price: 79.99,
  },
];

const Bestseller = () => {
  return (
    <>
      <h4 className="text-center m-4 font-bold">ÇOK SATANLAR</h4>
      <div className="container mx-auto justify-center my-2 flex flex-wrap gap-6 ">
        {products.map((product) => (
          <Card
            key={product.id}
            name={product.name}
            image={product.image}
            description={product.desc}
            price={product.price}
          />
        ))}
      </div>
    </>
  );
};

export default Bestseller;
