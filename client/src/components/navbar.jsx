import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <h1>SkillSwap</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/how-it-works">How It Works</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
        <Link to="/register" className="cta-link">Join Now</Link>
      </nav>
    </header>
  );
}
