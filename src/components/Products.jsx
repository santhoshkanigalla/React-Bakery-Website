import products from "../data/products";
import ProductCard from "./ProductCard";
import "../styles/products.css";

function Products() {
  return (
    <section className="products">
      <h2>Popular Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
          />
        ))}
      </div>
    </section>
  );
}

export default Products;