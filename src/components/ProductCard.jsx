function ProductCard({ name, price, image }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <div className="product-content">
        <h3>{name}</h3>
        <p>{price}</p>
      </div>
    </div>
  );
}

export default ProductCard;