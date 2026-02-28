import { Sparkles } from 'lucide-react';

export default function Knowledge() {
    const knowledgeTopics = [
        { title: "The Four Vedas", description: "Rigveda, Yajurveda, Samaveda, and Atharvaveda - the foundational scriptures of Hinduism that encapsulate ancient wisdom and mantras." },
        { title: "Upanishads", description: "The philosophical texts that form the theoretical basis for the Hindu religion, exploring the concepts of Brahman (ultimate reality) and Atman (soul)." },
        { title: "Yoga and Meditation", description: "The spiritual, mental, and physical practices aimed to attain inner peace and ultimately Moksha (liberation)." },
        { title: "Karma and Reincarnation", description: "The profound concepts of action, universal intent, and the cycle of the soul's evolution across lifetimes." }
    ];

    return (
        <div className="container fade-in">
            <div className="section-header">
                <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                    <Sparkles size={32} /> Knowledge Hub
                </h2>
                <div className="section-line"></div>
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', maxWidth: '600px', textAlign: 'center' }}>
                    A sanctuary to learn and understand the deeper philosophical truths and foundational texts of Sanatan Dharma.
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                {knowledgeTopics.map((topic, index) => (
                    <div key={index} className="hover-lift" style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', borderLeft: '4px solid var(--saffron)' }}>
                        <h3 style={{ fontSize: '1.4rem', color: 'var(--maroon)', marginBottom: '1rem' }}>{topic.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{topic.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
