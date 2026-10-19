function Footer() {
  return (
    <footer className="mc-footer">
      <div className="mc-footer-container">
        <div className="mc-footer-about">
          <h2>
            Mother<span className="mc-logo-highlight">Connect</span> ♡
          </h2>

          <p>
            Connecting mothers to share experiences, exchange baby items,
            plan meetups, and build supportive friendships.
          </p>
        </div>

        <div className="mc-footer-links">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/discover">Discover Mothers</a>
          <a href="/borrow">Borrow Items</a>
          <a href="/meetups">Meetups</a>
        </div>

        <div className="mc-footer-links">
          <h3>Get in Touch</h3>
          <a href="/profile">My Profile</a>
          <a href="mailto:yordanosadane126@gmail.com">
            Contact Us
          </a>
        </div>
      </div>

      <div className="mc-footer-bottom">
        <p>
          © {new Date().getFullYear()} MotherConnect. Made with ♥ for mothers.
        </p>
      </div>
    </footer>
  );
}

export default Footer;