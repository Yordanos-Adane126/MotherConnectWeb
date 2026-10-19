import { Link } from "react-router-dom";
function Navigation() {
  return (
    <header className="mc-header">
      <div className="mc-nav-container">
        <Link to="/" className="mc-logo">
          <span className="mc-logo-icon">♡</span>
          <span>
            Mother<span className="mc-logo-highlight">Connect</span>
          </span>
        </Link>

        <nav className="mc-nav-links">
          <Link to="/" className="mc-nav-link active">
            Home
          </Link>
          <Link to="/discover" className="mc-nav-link">
            Discover
          </Link>
          <Link to="/borrow" className="mc-nav-link">
            Borrow
          </Link>
          <Link to="/meetups" className="mc-nav-link">
            Meetups
          </Link>
          <Link to="/profile" className="mc-nav-link">
            Profile
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navigation;
