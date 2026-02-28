import { Link } from 'react-router-dom';
import { Sparkles, BookOpen, ScrollText } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-brand">
          <Sparkles className="brand-icon" />
          <span className="brand-text">MokshMind</span>
        </Link>
        <div className="nav-links">
          <Link to="/quotes" className="nav-link hover-lift">
            <ScrollText size={18} />
            Daily Quotes
          </Link>
          <Link to="/legends" className="nav-link hover-lift">
            <BookOpen size={18} />
            Legends
          </Link>
          <Link to="/knowledge" className="nav-link hover-lift">
            <Sparkles size={18} />
            Knowledge Hub
          </Link>
        </div>
      </div>
    </nav>
  );
}
