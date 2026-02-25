import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, AlertCircle, RefreshCw, Lock, Rocket, ArrowRight } from 'lucide-react';

const TESTS = [
    { id: 'jd-req', label: 'JD required validation works', hint: 'Go to /dashboard/practice and click Analyze with empty JD. Does it block and show message?' },
    { id: 'jd-short', label: 'Short JD warning shows for <200 chars', hint: 'Paste "Hiring frontend developer" and click Analyze. Does yellow warning banner appear?' },
    { id: 'skills-group', label: 'Skills extraction groups correctly', hint: 'Paste JD with DSA and React. Does Results page show coreCS and web categories accurately?' },
    { id: 'round-map', label: 'Round mapping changes based on company + skills', hint: 'Analyze Amazon (Enterprise) vs default Startup. Do standard online/tech rounds appear vs practical/culture rounds?' },
    { id: 'score-calc', label: 'Score calculation is deterministic', hint: 'Analyze same JD twice. Is Base Score identical?' },
    { id: 'skill-toggle', label: 'Skill toggles update score live', hint: 'Click a skill under Key Skills. Does the Final Score gauge animate and recalculate?' },
    { id: 'persist-ref', label: 'Changes persist after refresh', hint: 'Toggle a skill, then reload the page (F5). Does your toggled state hold?' },
    { id: 'history-save', label: 'History saves and loads correctly', hint: 'Go to /dashboard/assessments. Are past analyses listed properly without crashing?' },
    { id: 'export-btn', label: 'Export buttons copy the correct content', hint: 'Click "Copy Questions" or "Download .TXT" in Results. Is the clipboard data structured and correct?' },
    { id: 'no-err', label: 'No console errors on core pages', hint: 'Open F12 Console. Navigate Practice -> Results -> History. Are there zero React red errors?' }
];

export const TestChecklist = () => {
    const [checkedState, setCheckedState] = useState(Array(10).fill(false));
    const [isLoaded, setIsLoaded] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const saved = localStorage.getItem('prp_test_checklist');
        if (saved) {
            try {
                setCheckedState(JSON.parse(saved));
            } catch (e) {
                console.error("Corrupted checklist storage", e);
            }
        }
        setIsLoaded(true);
    }, []);

    const passedCount = checkedState.filter(Boolean).length;

    const handleToggle = (index) => {
        const nextState = [...checkedState];
        nextState[index] = !nextState[index];
        setCheckedState(nextState);
        localStorage.setItem('prp_test_checklist', JSON.stringify(nextState));
    };

    const handleReset = () => {
        const emptyArray = Array(10).fill(false);
        setCheckedState(emptyArray);
        localStorage.setItem('prp_test_checklist', JSON.stringify(emptyArray));
    };

    if (!isLoaded) return null;

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-main)', fontFamily: "'Inter', sans-serif" }}>
            <div style={{ background: 'white', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 'bold' }}>
                        <CheckCircle size={20} /> Pre-Flight Testing
                    </div>
                    <button className="btn" style={{ padding: '6px 14px', background: 'var(--bg-light)', border: '1px solid var(--border-color)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }} onClick={() => navigate('/dashboard/practice')}>
                        Back to App
                    </button>
                </div>
            </div>

            <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '8px' }}>QA Verification</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Complete all test cases below to unlock deployment.</p>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <div style={{ padding: '8px 16px', borderRadius: '8px', background: passedCount === 10 ? 'var(--success-bg)' : 'white', border: passedCount === 10 ? '1px solid var(--success-bg)' : '1px solid var(--border-color)', display: 'inline-block' }}>
                            <div style={{ fontSize: '0.75rem', color: passedCount === 10 ? 'var(--success-text)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'bold' }}>Ship Status</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: passedCount === 10 ? 'var(--success-text)' : 'var(--text-main)' }}>Tests Passed: {passedCount} / 10</div>
                        </div>
                    </div>
                </div>

                {passedCount < 10 && (
                    <div style={{ padding: '16px', borderRadius: '8px', background: '#FEF3C7', color: '#92400E', border: '1px solid #FDE68A', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <AlertCircle size={20} />
                        <strong>Fix issues before shipping.</strong> You must verify all core workflows above to proceed to the ship step.
                    </div>
                )}

                <div className="card" style={{ background: 'white', padding: '0', borderRadius: '12px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                    {TESTS.map((test, i) => (
                        <div key={test.id} style={{ padding: '20px 24px', borderBottom: i < 9 ? '1px solid var(--border-color)' : 'none', display: 'flex', gap: '16px', alignItems: 'flex-start', background: checkedState[i] ? 'var(--bg-light)' : 'white', transition: 'background 0.2s' }}>
                            <input
                                type="checkbox"
                                checked={checkedState[i]}
                                onChange={() => handleToggle(i)}
                                style={{ width: '20px', height: '20px', cursor: 'pointer', marginTop: '2px', accentColor: 'var(--primary)' }}
                                id={`test-${test.id}`}
                            />
                            <div style={{ flex: 1 }}>
                                <label htmlFor={`test-${test.id}`} style={{ fontWeight: '600', fontSize: '1.05rem', color: checkedState[i] ? 'var(--primary)' : 'var(--text-main)', cursor: 'pointer', display: 'block', marginBottom: '4px' }}>
                                    {test.label}
                                </label>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    <strong>How to test:</strong> {test.hint}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', paddingBottom: '60px' }}>
                    <button className="btn" onClick={handleReset} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'white', border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                        <RefreshCw size={16} /> Reset checklist
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate('/prp/08-ship')}
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px', opacity: passedCount === 10 ? 1 : 0.6 }}
                    >
                        Proceed to Ship <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export const ShipPage = () => {
    const [passed, setPassed] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const saved = localStorage.getItem('prp_test_checklist');
        if (saved) {
            try {
                const arr = JSON.parse(saved);
                if (Array.isArray(arr) && arr.filter(Boolean).length === 10) {
                    setPassed(true);
                }
            } catch (e) { }
        }
    }, []);

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-main)', fontFamily: "'Inter', sans-serif" }}>
            <div className="card" style={{ maxWidth: '500px', width: '100%', textAlign: 'center', padding: '40px' }}>
                {!passed ? (
                    <>
                        <div style={{ margin: '0 auto 24px', width: '64px', height: '64px', borderRadius: '50%', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF' }}>
                            <Lock size={32} />
                        </div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Deployment Locked</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
                            You cannot ship this platform until all 10 pre-flight readiness checks are verified. Please complete the QA process.
                        </p>
                        <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => navigate('/prp/07-test')}>
                            Go to Checklists
                        </button>
                    </>
                ) : (
                    <>
                        <div style={{ margin: '0 auto 24px', width: '64px', height: '64px', borderRadius: '50%', background: 'var(--success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success-text)' }}>
                            <Rocket size={32} />
                        </div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '12px', color: 'var(--primary)' }}>Ready for Launch!</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
                            All systems have been verified. The Placement Readiness Platform engine passes data structures, history recovery, deterministic fallback, and scoring metrics.
                        </p>
                        <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => navigate('/dashboard')}>
                            Return to Dashboard
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};
