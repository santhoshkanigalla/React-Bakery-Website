import "../styles/navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">
        BAKERY
      </div>

      <nav className="nav-links">

        <a href="#home">Home</a>

        <a href="#about">About</a>

        <a href="#gallery">Gallery</a>

        <a href="#contact">Contact</a>

      </nav>

    </header>
  );
}

export default Navbar;