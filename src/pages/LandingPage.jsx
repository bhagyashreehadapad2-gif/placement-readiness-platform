import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Video, BarChart, ChevronRight, Info } from 'lucide-react';
import { analyzeJD, saveToHistory } from '../utils/analysisEngine';

const QuickAnalyzeForm = () => {
    const [jd, setJd] = useState('');
    const [warning, setWarning] = useState(null);
    const navigate = useNavigate();

    const handleAnalyze = (e) => {
        e.preventDefault();
        if (!jd.trim()) return;

        if (jd.length < 200) {
            setWarning("This JD is too short to analyze deeply. Paste full JD for better output.");
            // We still proceed if they click again or maybe we just show it.
            // User said "show calm warning", usually implies it doesn't block but informs.
        }

        const result = analyzeJD("", "", jd);
        saveToHistory(result);
        navigate(`/dashboard/results?id=${result.id}`);
    };

    return (
        <form onSubmit={handleAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {warning && (
                <div style={{ padding: '10px', background: 'hsl(35, 100%, 96%)', color: 'hsl(35, 90%, 30%)', borderRadius: '6px', fontSize: '0.85rem', border: '1px solid hsl(35, 90%, 80%)' }}>
                    <Info size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                    {warning}
                </div>
            )}
            <textarea
                placeholder="Paste Job Description here... (Internal analysis engine will harden results)"
                style={{ width: '100%', minHeight: '120px', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.95rem', resize: 'vertical' }}
                value={jd}
                onChange={(e) => {
                    setJd(e.target.value);
                    if (e.target.value.length >= 200) setWarning(null);
                }}
                required
            />
            <button type="submit" className="btn btn-primary" style={{ width: 'max-content', padding: '12px 24px' }}>
                Analyze Instantly <ChevronRight size={18} />
            </button>
        </form>
    );
};

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-wrapper">
            {/* Hero Section */}
            <header className="hero" style={{ padding: 'var(--space-xl) 0', textAlign: 'center', background: 'white', borderBottom: '1px solid var(--border-color)' }}>
                <div className="container">
                    <h1 style={{ marginBottom: 'var(--space-sm)' }}>Ace Your Placement</h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: 'var(--space-md)', maxWidth: '600px', margin: '0 auto var(--space-md)' }}>
                        Paste your Job Description below to get a deep analysis of your alignment and a custom 7-day preparation plan.
                    </p>

                    <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'left', background: 'var(--bg-light)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                        <QuickAnalyzeForm />
                    </div>
                </div>
            </header>

            {/* Features Grid */}
            <section className="features" style={{ padding: 'var(--space-xl) 0' }}>
                <div className="container">
                    <div className="grid-3">
                        <div className="card">
                            <div style={{ color: 'var(--primary)', marginBottom: 'var(--space-sm)' }}><Code size={32} /></div>
                            <h3>Practice Problems</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Solve curated problems from top tier companies and sharpen your logic.</p>
                        </div>
                        <div className="card">
                            <div style={{ color: 'var(--primary)', marginBottom: 'var(--space-sm)' }}><Video size={32} /></div>
                            <h3>Mock Interviews</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Simulate real interview environments with AI-driven mock sessions.</p>
                        </div>
                        <div className="card">
                            <div style={{ color: 'var(--primary)', marginBottom: 'var(--space-sm)' }}><BarChart size={32} /></div>
                            <h3>Track Progress</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Monitor your performance metrics and identify areas for improvement.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ padding: 'var(--space-xl) 0 var(--space-md)', borderTop: '1px solid var(--border-color)', background: 'white' }}>
                <div className="container">
                    <div className="grid-3" style={{ textAlign: 'left', marginBottom: 'var(--space-xl)' }}>
                        <div>
                            <h4 style={{ marginBottom: 'var(--space-sm)' }}>Platform</h4>
                            <ul style={{ listStyle: 'none', color: 'var(--text-muted)' }}>
                                <li style={{ marginBottom: '8px', cursor: 'pointer' }}>Skill Assessment</li>
                                <li style={{ marginBottom: '8px', cursor: 'pointer' }}>Practice Tracks</li>
                                <li style={{ marginBottom: '8px', cursor: 'pointer' }}>Mock Interviews</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style={{ marginBottom: 'var(--space-sm)' }}>Resources</h4>
                            <ul style={{ listStyle: 'none', color: 'var(--text-muted)' }}>
                                <li style={{ marginBottom: '8px', cursor: 'pointer' }}>Placement Guide</li>
                                <li style={{ marginBottom: '8px', cursor: 'pointer' }}>Interview Tips</li>
                                <li style={{ marginBottom: '8px', cursor: 'pointer' }}>Success Stories</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style={{ marginBottom: 'var(--space-sm)' }}>Company</h4>
                            <ul style={{ listStyle: 'none', color: 'var(--text-muted)' }}>
                                <li style={{ marginBottom: '8px', cursor: 'pointer' }}>About Us</li>
                                <li style={{ marginBottom: '8px', cursor: 'pointer' }}>Privacy Policy</li>
                                <li style={{ marginBottom: '8px', cursor: 'pointer' }}>Terms of Service</li>
                            </ul>
                        </div>
                    </div>
                    <p style={{ color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: 'var(--space-md)', fontSize: '0.875rem' }}>
                        &copy; {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
