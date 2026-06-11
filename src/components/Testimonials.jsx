import testimonials from "../data/testimonials";
import TestimonialCard from "./TestimonialCard";
import "../styles/testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials">

      <h2>Testimonials</h2>

      <div className="testimonial-grid">

        {testimonials.map((item) => (
          <TestimonialCard
            key={item.id}
            {...item}
          />
        ))}

      </div>

    </section>
  );
}

export default Testimonials;