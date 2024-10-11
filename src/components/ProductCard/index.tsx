import Card from "./Card";
const products = [
  {
    image: "https://via.placeholder.com/150",
    name: "Product 1",
    description: "This is a short description of product 1.",
    price: 29.99,
  },
  {
    image: "https://via.placeholder.com/150",
    name: "Product 2",
    description: "This is a short description of product 2.",
    price: 49.99,
  },
  {
    image: "https://via.placeholder.com/150",
    name: "Product 3",
    description: "This is a short description of product 3.",
    price: 19.99,
  },
];

const index = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-8">
      {products.map((product, index) => (
        <Card
          key={index}
          image={product.image}
          name={product.name}
          description={product.description}
          price={product.price}
        />
      ))}
    </div>
  );
};

export default index;
