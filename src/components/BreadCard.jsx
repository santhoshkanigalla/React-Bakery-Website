function BreadCard({ name, description, image }) {
  return (
    <div className="bread-card">
      <img src={image} alt={name} />

      <div className="bread-content">
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default BreadCard;