import "../styles/gallery.css";

function Gallery() {
  return (
    <section id="gallery" className="gallery">

      <h2>Gallery</h2>

      <div className="gallery-grid">

  <img
    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800"
    alt="Fresh Bread"
  />

  <img
    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"
    alt="Chocolate Cake"
  />

  <img
  src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800"
  alt="Cupcake"
  />

      </div>

    </section>
  );
}

export default Gallery;