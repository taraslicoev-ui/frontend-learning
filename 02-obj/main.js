const product = {
  title: "Sample Product",
  price: 29.99,
  details: {
    color: "Red",
    weight: 1.5,
  },
};

product.inStock = true;
product.price = 30;
delete product.details.weight;

// console.log(product);

const updatedProduct = {
  ...product,
  price: 33,
  details: {
    color: "Blue",
  },
};

console.log(updatedProduct);
console.log(product);

const {
  title,
  details: { color },
} = updatedProduct;

console.log(title);
console.log(color);
