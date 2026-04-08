export default function Contact() {
  return (
    <section className="card form-card">
      <h2>Contact Us</h2>
      <form className="form-grid">
        <input type="text" placeholder="Subject" required />
        <input type="email" placeholder="Your Email" required />
        <textarea rows="5" placeholder="Type your message"></textarea>
        <button className="btn-primary" type="submit">Send</button>
      </form>
    </section>
  );
}
