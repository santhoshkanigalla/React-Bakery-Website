import "../styles/contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

      <h2>Contact Us</h2>

      <form>

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <textarea
          placeholder="Message"
        />

        <button>
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;