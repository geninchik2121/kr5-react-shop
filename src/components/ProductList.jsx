import ProductCard from "./ProductCard.jsx";
export default function ProductList({ products, onAdd }) {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  );
}
