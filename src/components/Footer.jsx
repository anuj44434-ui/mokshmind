import './Footer.css';
import { Sparkles } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <Sparkles className="brand-icon" size={24} />
                    <span className="brand-text">MokshMind</span>
                </div>
                <p className="footer-description">
                    A sanctuary for the mind and soul, bringing the timeless wisdom of Sanatan Dharma to the modern seeker.
                </p>
                <div className="footer-links">
                    <a href="#" className="hover-lift">Privacy Policy</a>
                    <a href="#" className="hover-lift">Terms of Service</a>
                    <a href="#" className="hover-lift">Contact Us</a>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} MokshMind. All inner peace reserved.</p>
                </div>
            </div>
        </footer>
    );
}
