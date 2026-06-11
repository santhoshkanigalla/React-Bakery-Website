import breads from "../data/breads";
import BreadCard from "./BreadCard";
import "../styles/featured-breads.css";

function FeaturedBreads() {
  return (
    <section className="featured-breads">
      <h2>Our Fresh Breads</h2>

      <div className="bread-grid">
        {breads.map((bread) => (
          <BreadCard
            key={bread.id}
            {...bread}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedBreads;