import ProductCard from "./ProductCard";

const products = [
  { id: 1, title: "Jon", price: 200, inStock: true },
  { id: 2, title: "Bred", price: 300, inStock: true },
  { id: 3, title: "Ivan", price: 500, inStock: false },
  { id: 4, title: "Gay", price: 100, inStock: false },
];

const ProductList = () => {
  return (
    <ul>
      {products
        .filter((product) => product.inStock)
        .map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            inStock={product.inStock}
          />
        ))}
    </ul>
  );
};

export default ProductList;
