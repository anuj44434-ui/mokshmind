import QuoteCard from '../components/QuoteCard';
import { ScrollText } from 'lucide-react';

export default function Quotes() {
    // Mock data for quotes
    const quotesList = [
        {
            id: 1,
            quote: "You have the right to work, but never to the fruit of work. You should never engage in action for the sake of reward, nor should you long for inaction.",
            author: "Bhagavad Gita",
            source: "Chapter 2, Verse 47"
        },
        {
            id: 2,
            quote: "The mind acts like an enemy for those who do not control it.",
            author: "Bhagavad Gita",
            source: "Chapter 6, Verse 6"
        },
        {
            id: 3,
            quote: "As the blazing fire reduces wood to ashes, similarly, the fire of Self-knowledge reduces all Karma to ashes.",
            author: "Bhagavad Gita",
            source: "Chapter 4, Verse 37"
        },
        {
            id: 4,
            quote: "A person can rise through the efforts of his own mind; or draw himself down, in the same manner. Because each person is his own friend or enemy.",
            author: "Bhagavad Gita",
            source: "Chapter 6, Verse 5"
        }
    ];

    return (
        <div className="container fade-in">
            <div className="section-header">
                <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                    <ScrollText size={32} /> Daily Quotes
                </h2>
                <div className="section-line"></div>
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', maxWidth: '600px', textAlign: 'center' }}>
                    Explore the profound wisdom encapsulated in the verses of ancient scriptures and teachings of great sages.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {quotesList.map((q) => (
                    <div key={q.id}>
                        <QuoteCard quote={q.quote} author={q.author} source={q.source} />
                    </div>
                ))}
            </div>
        </div>
    );
}
