const ProductCard = ({ title, price, inStock }) => {
  return (
    <li className="product-card">
      <h3>{title}</h3>
      <p>{price}</p>
      <p>{inStock ? "Есть в наличии" : "Нет в наличии"}</p>
    </li>
  );
};

export default ProductCard;
