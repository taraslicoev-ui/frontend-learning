const ProductCard = ({ title, price, onBuy }) => {
  return (
    <article>
      <h3>{title}</h3>
      <p>{price} грн</p>
      <button onClick={() => onBuy(title)}>Купить</button>
    </article>
  );
};

export default ProductCard;