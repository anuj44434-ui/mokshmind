import { ArrowRight, BookOpen, ScrollText } from 'lucide-react';
import { Link } from 'react-router-dom';
import QuoteCard from '../components/QuoteCard';
import LegendCard from '../components/LegendCard';
import './Home.css';

export default function Home() {
    const dailyQuote = {
        quote: "You have the right to work, but never to the fruit of work. You should never engage in action for the sake of reward, nor should you long for inaction.",
        author: "Bhagavad Gita",
        source: "Chapter 2, Verse 47"
    };

    const featuredLegend = {
        id: "samudra-manthan",
        title: "Samudra Manthan: The Churning of the Ocean",
        summary: "The epic story of the Devas and Asuras churning the cosmic ocean of milk to obtain the nectar of immortality (Amrita), revealing ancient wisdom and powerful artifacts.",
        category: "Mythology",
        imageUrl: "" // Intentionally empty to show gradient placeholder
    };

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-container">
                    <div className="hero-content fade-in">
                        <h1 className="hero-title">Discover the Timeless Wisdom of Sanatan Dharma</h1>
                        <p className="hero-subtitle">
                            Explore ancient legends, daily spiritual quotes, and the profound knowledge of the Vedas and Upanishads to find inner peace and guidance.
                        </p>
                        <div className="hero-actions">
                            <Link to="/knowledge" className="btn btn-primary">
                                Explore Knowledge <BookOpen size={18} />
                            </Link>
                            <Link to="/quotes" className="btn btn-secondary">
                                Daily Quotes <ScrollText size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Daily Content Section */}
            <section className="daily-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Daily Inspiration</h2>
                        <div className="section-line"></div>
                    </div>
                    <div className="daily-grid">
                        <div className="daily-quote-wrapper">
                            <h3 className="subsection-title">Quote of the Day</h3>
                            <QuoteCard {...dailyQuote} />
                        </div>
                        <div className="daily-legend-wrapper">
                            <h3 className="subsection-title">Featured Legend</h3>
                            <LegendCard {...featuredLegend} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Intro to Dharma */}
            <section className="dharma-intro-section">
                <div className="container dharma-intro-container">
                    <div className="dharma-intro-content">
                        <h2 className="section-title">The Path of Eternal Truth</h2>
                        <p className="dharma-intro-text">
                            Sanatan Dharma, often translated as the "Eternal Order" or "Eternal Truth," is not just a religion, but a way of life. It encompasses diverse philosophies, spiritual practices, and ethical guidelines that have evolved over thousands of years in the Indian subcontinent.
                        </p>
                        <Link to="/knowledge" className="dharma-intro-link hover-lift">
                            Learn more about Dharma <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
