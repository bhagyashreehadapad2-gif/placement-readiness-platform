import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from 'recharts';
import {
    ChevronRight, Calendar, Bell, User, Search, History as HistoryIcon,
    CheckCircle, FileText, Briefcase, Award, ArrowLeft, Clock,
    Building2, Users, Target, HelpCircle, Info
} from 'lucide-react';
import { analyzeJD, saveToHistory, getHistory, getEntryById, updateHistoryEntry, fetchAnalysis } from '../utils/analysisEngine';

/* --- Shared Components --- */
const Alert = ({ message, type = 'error', onRetry }) => (
    <div style={{
        padding: '16px',
        borderRadius: '8px',
        background: type === 'error' ? '#FEE2E2' : '#FEF3C7',
        color: type === 'error' ? '#991B1B' : '#92400E',
        border: `1px solid ${type === 'error' ? '#FECACA' : '#FDE68A'}`,
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    }}>
        <span>{message}</span>
        {onRetry && (
            <button
                onClick={onRetry}
                style={{
                    background: 'white',
                    border: '1px solid currentColor',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontSize: '0.875rem',
                    cursor: 'pointer'
                }}
            >
                Retry
            </button>
        )}
    </div>
);

/* --- Company Intel Component --- */
const CompanyIntelCard = ({ intel }) => {
    if (!intel) return null;
    return (
        <Card title="Company Intelligence">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div style={{ padding: '8px', background: 'white', borderRadius: '6px', color: 'var(--primary)' }}>
                        <Building2 size={20} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Industry</div>
                        <div style={{ fontWeight: '600' }}>{intel.industry}</div>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div style={{ padding: '8px', background: 'white', borderRadius: '6px', color: 'var(--primary)' }}>
                        <Users size={20} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Size Category</div>
                        <div style={{ fontWeight: '600' }}>{intel.size}</div>
                    </div>
                </div>

                <div style={{ padding: '12px', background: 'rgba(79, 70, 229, 0.05)', borderRadius: '8px', border: '1px dashed var(--primary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <Target size={16} color="var(--primary)" />
                        <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--primary)' }}>Typical Hiring Focus</span>
                    </div>
                    <p style={{ fontSize: '0.875rem', lineHeight: '1.5', color: '#4B5563' }}>{intel.hiringFocus}</p>
                </div>
            </div>
        </Card>
    );
};

/* --- Vertical Round Timeline Component --- */
const RoundTimeline = ({ rounds }) => {
    if (!rounds) return null;
    return (
        <Card title="Round Mapping">
            <div style={{ position: 'relative', paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ position: 'absolute', left: '7px', top: '10px', bottom: '10px', width: '2px', background: 'var(--border-color)' }}></div>
                {rounds.map((round, i) => (
                    <div key={i} style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '-24px', top: '4px', width: '16px', height: '16px', borderRadius: '50%', background: 'white', border: '2px solid var(--primary)', zIndex: 1 }}></div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-main)' }}>{round.roundTitle || round.round}</h4>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '4px 0' }}>
                                {(round.focusAreas || round.items || []).map((item, j) => (
                                    <span key={j} style={{ fontSize: '0.75rem', padding: '2px 8px', background: 'var(--bg-light)', border: '1px solid var(--border-color)', borderRadius: '4px', color: 'var(--text-muted)' }}>{item}</span>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', padding: '10px', background: 'hsl(245, 50%, 98%)', borderRadius: '6px', marginTop: '4px' }}>
                                <HelpCircle size={14} style={{ marginTop: '2px', color: 'var(--primary)' }} />
                                <div style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                                    <strong>Why this round?</strong> {round.whyItMatters || round.why}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

/* --- Shared Card Component --- */
const Card = ({ title, children, className = "" }) => (
    <div className={`card ${className}`} style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'white' }}>
        {title && <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-md)', fontWeight: '600' }}>{title}</h3>}
        <div style={{ flex: 1 }}>{children}</div>
    </div>
);

/* --- 1. Dashboard Overview Component (Updated) --- */
export const Dashboard = () => {
    const history = getHistory();
    const lastScore = history.length > 0 ? (history[0].finalScore || history[0].readinessScore) : 72;
    const recentEntries = history.slice(0, 3);
    const navigate = useNavigate();

    return (
        <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-md)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                <OverallReadiness score={lastScore} />
                <RadarChartComponent />
                <Card title="Quick Analyze">
                    <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>Ready to check your alignment for a new role?</p>
                    <button className="btn btn-primary" onClick={() => navigate('/dashboard/practice')}>Start New Analysis</button>
                </Card>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                <ContinuePractice />
                <WeeklyGoals />
                <Card title="Recent Activity">
                    {recentEntries.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {recentEntries.map(entry => (
                                <div key={entry.id} onClick={() => navigate(`/dashboard/results?id=${entry.id}`)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: '600' }}>{entry.company || "General"}</div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{entry.role || "Role Not Specified"}</div>
                                    </div>
                                    <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{entry.finalScore || entry.readinessScore}%</div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p style={{ color: 'var(--text-muted)' }}>No analysis history yet.</p>
                    )}
                </Card>
                <UpcomingAssessments />
            </div>
        </div>
    );
};

/* --- 2. Practice -> Analyze Page --- */
export const Practice = () => {
    const [formData, setFormData] = useState({ company: '', role: '', jd: '' });
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState(null);
    const [warning, setWarning] = useState(null);
    const navigate = useNavigate();

    const handleAnalyze = async (e) => {
        e.preventDefault();
        if (!formData.jd.trim()) {
            setError("Please paste a job description to analyze.");
            return;
        }

        if (formData.jd.length < 200) {
            setWarning("This JD is too short to analyze deeply. Paste full JD for better output.");
        } else {
            setWarning(null);
        }

        setIsAnalyzing(true);
        setError(null);

        try {
            const result = await fetchAnalysis(formData.company, formData.role, formData.jd);
            saveToHistory(result);
            setIsAnalyzing(false);
            navigate(`/dashboard/results?id=${result.id}`);
        } catch (err) {
            setIsAnalyzing(false);
            setError(err.message || "An unexpected error occurred during analysis.");
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: 'var(--space-md)' }}>Job Description Analysis</h2>
            <Card>
                {error && <Alert message={error} />}
                {warning && (
                    <div style={{ padding: '12px', background: 'hsl(35, 100%, 96%)', color: 'hsl(35, 90%, 30%)', borderRadius: '8px', border: '1px solid hsl(35, 90%, 80%)', marginBottom: '16px', fontSize: '0.9rem' }}>
                        <Info size={16} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                        {warning}
                    </div>
                )}
                <form onSubmit={handleAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Company Name</label>
                            <input
                                type="text"
                                placeholder="e.g. Google"
                                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)' }}
                                value={formData.company}
                                onChange={e => setFormData({ ...formData, company: e.target.value })}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Role</label>
                            <input
                                type="text"
                                placeholder="e.g. Software Engineer"
                                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)' }}
                                value={formData.role}
                                onChange={e => setFormData({ ...formData, role: e.target.value })}
                            />
                        </div>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Job Description (Required)</label>
                        <textarea
                            rows="10"
                            placeholder="Paste the full job description here..."
                            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', resize: 'vertical' }}
                            value={formData.jd}
                            onChange={e => {
                                setFormData({ ...formData, jd: e.target.value });
                                if (e.target.value.length >= 200) setWarning(null);
                            }}
                            required={true}
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={isAnalyzing}>
                        {isAnalyzing ? "Analyzing..." : "Analyze Alignment"}
                    </button>
                </form>
            </Card>
        </div>
    );
};

/* --- 3. Assessments -> History Page --- */
export const Assessments = () => {
    const [history, setHistory] = useState([]);
    const [corruptWarning, setCorruptWarning] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setHistory(getHistory());
        if (sessionStorage.getItem('placement_readiness_corrupt_warning') === 'true') {
            setCorruptWarning(true);
            sessionStorage.removeItem('placement_readiness_corrupt_warning');
        }
    }, []);

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Clock /> Analysis History
            </h2>
            {corruptWarning && (
                <Alert type="error" message="One saved entry couldn't be loaded. Create a new analysis." />
            )}
            <Card>
                {history.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {history.map(entry => (
                            <div
                                key={entry.id}
                                onClick={() => navigate(`/dashboard/results?id=${entry.id}`)}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 2fr 1fr 1fr',
                                    padding: '16px',
                                    borderRadius: '8px',
                                    border: '1px solid var(--border-color)',
                                    cursor: 'pointer',
                                    alignItems: 'center',
                                    transition: '0.2s'
                                }}
                                className="history-item"
                            >
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                    {new Date(entry.createdAt).toLocaleDateString()}
                                </div>
                                <div style={{ fontWeight: '600' }}>{entry.company || "N/A"} - {entry.role || "Role"}</div>
                                <div style={{ textAlign: 'center' }}>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '12px',
                                        background: (entry.finalScore || entry.readinessScore) > 70 ? 'var(--success-bg)' : 'var(--warning-bg)',
                                        color: (entry.finalScore || entry.readinessScore) > 70 ? 'var(--success-text)' : 'var(--warning-text)',
                                        fontSize: '0.75rem',
                                        fontWeight: 'bold'
                                    }}>
                                        {entry.finalScore || entry.readinessScore}% Match
                                    </span>
                                </div>
                                <div style={{ textAlign: 'right', color: 'var(--primary)' }}>View Details →</div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '40px' }}>
                        <HistoryIcon size={48} style={{ color: 'var(--border-color)', marginBottom: '16px' }} />
                        <p style={{ color: 'var(--text-muted)' }}>You haven't analyzed any JDs yet.</p>
                        <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/dashboard/practice')}>
                            Analyze First JD
                        </button>
                    </div>
                )}
            </Card>
            <style>{`
        .history-item:hover { background: var(--bg-light); border-color: var(--primary); }
      `}</style>
        </div>
    );
};

/* --- 4. Results Page --- */
export const Results = () => {
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');
    const [data, setData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const entry = getEntryById(id);
        if (entry) {
            if (!entry.skillConfidenceMap) entry.skillConfidenceMap = {};
            setData(entry);
        } else {
            const history = getHistory();
            if (history.length > 0) setData(history[0]);
        }
    }, [id]);

    const toggleSkill = (skill) => {
        if (!data) return;
        const currentStatus = data.skillConfidenceMap[skill] || 'practice';
        const newStatus = currentStatus === 'know' ? 'practice' : 'know';
        const newMap = { ...data.skillConfidenceMap, [skill]: newStatus };

        const allSkills = Object.values(data.extractedSkills).flat();
        const knownCount = Object.values(newMap).filter(v => v === 'know').length;
        const practiceCount = Math.max(0, allSkills.length - knownCount);

        // baseScore is protected. finalScore changes based on map.
        let newScore = (data.baseScore || 35) + (knownCount * 2) - (practiceCount * 2);
        newScore = Math.max(0, Math.min(100, newScore));

        const updated = updateHistoryEntry(data.id, {
            skillConfidenceMap: newMap,
            finalScore: newScore
        });
        if (updated) setData(updated);
    };

    const copyToClipboard = (text, type) => {
        navigator.clipboard.writeText(text);
        alert(`${type} copied to clipboard!`);
    };

    const downloadTxt = () => {
        if (!data) return;
        const content = `ANALYSIS RESULTS: ${data.company} - ${data.role}\nReadiness Score: ${data.readinessScore}%\nDate: ${new Date(data.createdAt).toLocaleDateString()}\n\nSKILLS EXTRACTED:\n${Object.entries(data.extractedSkills).map(([cat, skills]) => `${cat}: ${skills.join(', ')}`).join('\n')}\n\n7-DAY PREP PLAN:\n${data.plan.map(p => `${p.day}: ${p.topics.join(', ')}`).join('\n')}\n\nROUND-WISE CHECKLIST:\n${data.checklist.map(c => `${c.round}\n${c.items.map(i => `- [ ] ${i}`).join('\n')}`).join('\n\n')}\n\nTOP 10 INTERVIEW QUESTIONS:\n${data.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}`;
        const element = document.createElement("a");
        const file = new Blob([content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `${data.company}_Prep_Plan.txt`;
        document.body.appendChild(element);
        element.click();
    };

    if (!data) return <div>No analysis found. <button onClick={() => navigate('/dashboard/practice')}>Start New</button></div>;

    const allSkillsList = Object.values(data.extractedSkills).flat();
    const weakSkills = allSkillsList.filter(s => data.skillConfidenceMap[s] !== 'know').slice(0, 3);
    const planText = (data.plan7Days || []).map(p => `${p.day}: ${p.focus} - ${p.tasks.join(', ')}`).join('\n');
    const checklistText = (data.checklist || []).map(c => `${c.roundTitle}\n${c.items.join('\n')}`).join('\n\n');
    const questionsText = data.questions.map((q, i) => `${i + 1}. ${q}`).join('\n');

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button className="btn" style={{ padding: '8px', background: 'white', border: '1px solid var(--border-color)' }} onClick={() => navigate(-1)}><ArrowLeft size={18} /></button>
                    <div>
                        <h2 style={{ fontSize: '1.5rem' }}>Analysis: {data.company || "General"}</h2>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Engine:</span>
                            <span style={{ padding: '2px 8px', borderRadius: '4px', background: 'var(--bg-light)', color: 'var(--primary)', fontSize: '0.7rem', fontWeight: 'bold', border: '1px solid var(--border-color)' }}>
                                {data.engineStatus || "Standard"}
                            </span>
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn" style={{ padding: '8px 16px', background: 'white', border: '1px solid var(--border-color)', fontSize: '0.875rem' }} onClick={downloadTxt}>Download .TXT</button>
                    <button className="btn btn-primary" style={{ fontSize: '0.875rem' }} onClick={() => navigate('/dashboard/practice')}>New Analysis</button>
                </div>
            </div>
            <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                    <OverallReadiness score={data.finalScore || data.readinessScore} />
                    <CompanyIntelCard intel={data.companyIntel} />
                    <Card title="Key skills extracted">
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Click a tag to toggle your confidence.</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {Object.entries(data.extractedSkills).map(([cat, skills]) => (
                                <div key={cat}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{cat}</div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {skills.map(skill => {
                                            const isKnown = data.skillConfidenceMap[skill] === 'know';
                                            return (
                                                <button key={skill} onClick={() => toggleSkill(skill)} style={{ padding: '6px 14px', background: isKnown ? 'var(--success-bg)' : 'hsl(245, 58%, 96%)', color: isKnown ? 'var(--success-text)' : 'var(--primary)', border: isKnown ? '1px solid var(--success-text)' : '1px solid transparent', borderRadius: '16px', fontSize: '0.875rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.2s' }}>
                                                    {isKnown ? <CheckCircle size={14} /> : null} {skill}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                    <Card title="10 Likely Interview Questions">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {data.questions.map((q, i) => (
                                <div key={i} style={{ display: 'flex', gap: '12px', padding: '12px', background: 'var(--bg-light)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                                    <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>Q{i + 1}</span>
                                    <p style={{ fontSize: '0.925rem' }}>{q}</p>
                                </div>
                            ))}
                        </div>
                        <button className="btn" style={{ marginTop: '16px', width: '100%', border: '1px solid var(--border-color)', background: 'white' }} onClick={() => copyToClipboard(questionsText, 'Questions')}>Copy Questions</button>
                    </Card>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                    <RoundTimeline rounds={data.checklist} />
                    <Card title="7-Day Preparation Plan">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {(data.plan7Days || []).map((p, i) => (
                                <div key={i} style={{ display: 'flex', gap: '16px', borderBottom: i < (data.plan7Days || []).length - 1 ? '1px solid var(--border-color)' : 'none', paddingBottom: '12px' }}>
                                    <div style={{ minWidth: '80px' }}>
                                        <div style={{ fontWeight: 'bold', color: 'var(--primary)', fontSize: '0.875rem' }}>{p.day}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.focus}</div>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        {p.tasks.map((t, j) => (
                                            <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem' }}>
                                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)' }}></div> {t}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="btn" style={{ marginTop: '16px', width: '100%', border: '1px solid var(--border-color)', background: 'white' }} onClick={() => copyToClipboard(planText, 'Plan')}>Copy Plan</button>
                    </Card>
                </div>
            </div>
            <section style={{ background: 'var(--primary)', color: 'white', padding: '24px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-md)' }}>
                <div>
                    <h3 style={{ marginBottom: '8px', color: 'white' }}>Next Action</h3>
                    <p style={{ fontSize: '0.95rem', opacity: 0.9 }}>
                        {weakSkills.length > 0 ? (
                            <>Focus on your weak areas: <strong style={{ textDecoration: 'underline' }}>{weakSkills.join(', ')}</strong>. Start Day 1 plan now.</>
                        ) : (
                            "All skills verified. You are ready! Review the plan one last time."
                        )}
                    </p>
                </div>
                <button className="btn" style={{ background: 'white', color: 'var(--primary)' }} onClick={() => navigate('/dashboard/practice')}>Analyze Another JD</button>
            </section>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: 'var(--space-md)', fontStyle: 'italic' }}>
                <Info size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                Demo Mode: Company intel generated heuristically.
            </p>
        </div>
    );
};

/* --- Static Components --- */

const OverallReadiness = ({ score }) => {
    const clampedScore = Math.max(0, Math.min(100, Number(score) || 0));
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (clampedScore / 100) * circumference;

    return (
        <Card title="Overall Readiness">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '10px' }}>
                <div style={{ position: 'relative', width: '160px', height: '160px' }}>
                    <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
                        <circle cx="80" cy="80" r={radius} fill="transparent" stroke="#E2E8F0" strokeWidth="12" />
                        <circle cx="80" cy="80" r={radius} fill="transparent" stroke="var(--primary)" strokeWidth="12" strokeDasharray={circumference} style={{ strokeDashoffset: offset, transition: 'stroke-dashoffset 1s ease-out' }} strokeLinecap="round" />
                    </svg>
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: 'bold', display: 'block' }}>{clampedScore}</span>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>/ 100</span>
                    </div>
                </div>
                <p style={{ marginTop: 'var(--space-md)', fontSize: '1rem', fontWeight: '500', color: 'var(--text-muted)' }}>Readiness Score</p>
            </div>
        </Card>
    );
};

const UpcomingAssessments = () => {
    const assessments = [
        { title: "DSA Mock Test", time: "Tomorrow, 10:00 AM" },
        { title: "System Design Review", time: "Wed, 2:00 PM" },
        { title: "HR Interview Prep", time: "Friday, 11:00 AM" },
    ];
    return (
        <Card title="Assessments">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {assessments.map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                        <div style={{ padding: '8px', borderRadius: '8px', background: 'hsl(245, 58%, 95%)', color: 'var(--primary)' }}><Calendar size={16} /></div>
                        <div>
                            <div style={{ fontWeight: '600' }}>{item.title}</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{item.time}</div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export const Resources = () => <div className="card"><h2>Learning Resources</h2><p>Access study materials, cheat sheets, and videos.</p></div>;
export const Profile = () => <div className="card"><h2>User Profile</h2><p>Manage account settings.</p></div>;

const RadarChartComponent = () => {
    const data = [
        { subject: 'DSA', A: 120, fullMark: 150 },
        { subject: 'System Design', A: 98, fullMark: 150 },
        { subject: 'Communication', A: 86, fullMark: 150 },
        { subject: 'Resume', A: 99, fullMark: 150 },
        { subject: 'Aptitude', A: 85, fullMark: 150 },
    ];

    return (
        <Card title="Skill Breakdown">
            <div style={{ width: '100%', height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={30} domain={[0, 150]} />
                        <Radar name="Readiness" dataKey="A" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.6} />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

const ContinuePractice = () => {
    const [progress, setProgress] = useState(3);
    const total = 10;
    const percentage = (progress / total) * 100;

    return (
        <Card title="Continue Practice">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: '600' }}>Dynamic Programming</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        {progress === total ? "All topics complete!" : `${progress}/${total} completed`}
                    </div>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${percentage}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.3s' }}></div>
                </div>
                {/* Hidden buttons for testing */}
                <div style={{ display: 'flex', gap: '8px', opacity: 0, height: 0, overflow: 'hidden' }}>
                    <button id="set-progress-10" onClick={() => setProgress(10)}>10/10</button>
                    <button id="reset-progress" onClick={() => setProgress(3)}>3/10</button>
                </div>
            </div>
        </Card>
    );
};

const WeeklyGoals = () => {
    const solved = 12;
    const total = 20;
    const percentage = (solved / total) * 100;
    const days = [
        { day: 'M', active: true },
        { day: 'T', active: true },
        { day: 'W', active: true },
        { day: 'T', active: false },
        { day: 'F', active: true },
        { day: 'S', active: false },
        { day: 'S', active: false },
    ];

    return (
        <Card title="Weekly Goals">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Problems Solved</div>
                    <div style={{ fontWeight: 'bold' }}>{solved}/{total}</div>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${percentage}%`, height: '100%', background: 'var(--success)', transition: 'width 0.3s' }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 4px' }}>
                    {days.map((d, i) => (
                        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                            <div style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                background: d.active ? 'var(--primary)' : 'var(--border-color)',
                                border: d.active ? 'none' : '1px solid var(--border-color)'
                            }}></div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{d.day}</span>
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
};
