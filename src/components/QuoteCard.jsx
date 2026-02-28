import { Quote } from 'lucide-react';
import './QuoteCard.css';

export default function QuoteCard({ quote, author, source }) {
    return (
        <div className="quote-card hover-lift fade-in">
            <Quote className="quote-icon" size={32} />
            <blockquote className="quote-text">{quote}</blockquote>
            <div className="quote-meta">
                <p className="quote-author">- {author}</p>
                {source && <p className="quote-source">{source}</p>}
            </div>
        </div>
    );
}
