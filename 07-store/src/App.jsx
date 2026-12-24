import './App.css'
import ProductCard from './components/ProductCard';

function App() {

  const products = [
    {name: 'Ноутбук', id: 23},
    {name: 'Телефон', id: 24},
  ]

  const handleBuy = (title) => {
    console.log(`Куплен товар : ${title}`);
  }

  const handleDelete = (id) => console.log("Удалить товар", id);

  {products.map((product) => (
    <ProductCard key={product.id} {...product} onDelete={handleDelete} />
  ))}

  return (
    <>
      <ProductCard title="Ноутбук" price={25000} onBuy={handleBuy} />
      <button onClick={() => onDelete(id)}>Удалить</button>
    </>
  )
}

export default App
