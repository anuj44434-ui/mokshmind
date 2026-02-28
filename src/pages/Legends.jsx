import LegendCard from '../components/LegendCard';
import { BookOpen } from 'lucide-react';

export default function Legends() {
    const legendsList = [
        {
            id: "samudra-manthan",
            title: "Samudra Manthan",
            summary: "The epic story of the Devas and Asuras churning the cosmic ocean of milk to obtain the nectar of immortality.",
            category: "Mythology"
        },
        {
            id: "ramayana-bridge",
            title: "Ram Setu Construction",
            summary: "The devotion of the Vanara Sena and the little squirrel in building the bridge to Lanka for Lord Rama.",
            category: "Epic"
        },
        {
            id: "narasimha-avatar",
            title: "The Avatar of Narasimha",
            summary: "Lord Vishnu takes the half-man, half-lion form to protect his devotee Prahlad from the demon king Hiranyakashipu.",
            category: "Avatar"
        }
    ];

    return (
        <div className="container fade-in">
            <div className="section-header">
                <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                    <BookOpen size={32} /> Legends of Dharma
                </h2>
                <div className="section-line"></div>
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', maxWidth: '600px', textAlign: 'center' }}>
                    Dive into the historic and mythological tales that illustrate the victory of Dharma over Adharma.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {legendsList.map((l) => (
                    <div key={l.id}>
                        <LegendCard {...l} />
                    </div>
                ))}
            </div>
        </div>
    );
}
