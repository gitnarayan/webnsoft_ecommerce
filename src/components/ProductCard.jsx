export default function ProductCard({ product, addToCart }) {
  return (
    <div style={{ border: "1px solid #6e1212ff", padding: 10, width: 200 }}>
      <img src={product.image} alt={product.title} width="100" />
      <h4>{product.title}</h4>
      <p>₹ {product.price}</p>
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}


