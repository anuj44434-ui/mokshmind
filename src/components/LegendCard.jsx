import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './LegendCard.css';

export default function LegendCard({ id, title, summary, imageUrl, category }) {
    return (
        <div className="legend-card hover-lift fade-in">
            <div className="legend-image-container">
                {imageUrl ? (
                    <img src={imageUrl} alt={title} className="legend-image" />
                ) : (
                    <div className="legend-image-placeholder">
                        <span className="legend-category-badge">{category}</span>
                    </div>
                )}
            </div>
            <div className="legend-content">
                <h3 className="legend-title">{title}</h3>
                <p className="legend-summary">{summary}</p>
                <Link to={`/legends/${id}`} className="legend-link">
                    Read Story <ArrowRight size={16} />
                </Link>
            </div>
        </div>
    );
}
