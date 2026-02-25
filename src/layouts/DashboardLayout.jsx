import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, BookOpen, CheckSquare, FileText, User, Bell } from 'lucide-react';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Practice', path: '/dashboard/practice', icon: <BookOpen size={20} /> },
        { name: 'Assessments', path: '/dashboard/assessments', icon: <CheckSquare size={20} /> },
        { name: 'Resources', path: '/dashboard/resources', icon: <FileText size={20} /> },
        { name: 'Profile', path: '/dashboard/profile', icon: <User size={20} /> },
    ];

    return (
        <div className="dashboard-container" style={{ display: 'flex', minHeight: '100vh', position: 'relative' }}>
            {/* Sidebar */}
            <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div style={{ padding: 'var(--space-md)', borderBottom: '1px solid var(--border-color)', fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    Placement Prep
                    <button className="mobile-close" onClick={() => setIsSidebarOpen(false)}>
                        <Bell size={20} />
                    </button>
                </div>
                <nav style={{ padding: 'var(--space-sm) 0', flex: 1 }}>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            end={item.path === '/dashboard'}
                            onClick={() => setIsSidebarOpen(false)}
                            style={({ isActive }) => ({
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '12px var(--space-md)',
                                textDecoration: 'none',
                                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                                background: isActive ? 'hsl(245, 58%, 96%)' : 'transparent',
                                borderLeft: isActive ? '4px solid var(--primary)' : '4px solid transparent',
                                fontWeight: isActive ? '600' : '500',
                            })}
                        >
                            {item.icon}
                            {item.name}
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Main Content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                {/* Header */}
                <header className="dashboard-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <button
                            className="mobile-toggle"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <LayoutDashboard size={24} />
                        </button>
                        <h3 style={{ fontSize: '1.25rem' }}>Placement Prep</h3>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <Bell size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                            <User size={20} color="var(--text-muted)" />
                        </div>
                    </div>
                </header>

                {/* Workspace */}
                <main style={{ padding: 'var(--space-md)', flex: 1, overflowY: 'auto' }}>
                    <Outlet />
                </main>
            </div>
            <style>{`
                .sidebar {
                    width: var(--sidebar-width);
                    background: white;
                    border-right: 1px solid var(--border-color);
                    display: flex;
                    flex-direction: column;
                    position: fixed;
                    top: 0;
                    bottom: 0;
                    left: 0;
                    zIndex: 1000;
                    transform: translateX(-100%);
                    transition: transform 0.3s ease;
                }

                .sidebar.open {
                    transform: translateX(0);
                }

                .sidebar-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.5);
                    zIndex: 999;
                }

                .dashboard-header {
                    height: var(--header-height);
                    background: white;
                    border-bottom: 1px solid var(--border-color);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 var(--space-md);
                    zIndex: 500;
                }

                .mobile-toggle, .mobile-close {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 8px;
                    display: none;
                }

                @media (min-width: 769px) {
                    .sidebar {
                        transform: none;
                        position: relative;
                    }
                    .sidebar-overlay {
                        display: none;
                    }
                    .mobile-toggle, .mobile-close {
                        display: none;
                    }
                }

                @media (max-width: 768px) {
                    .mobile-toggle, .mobile-close {
                        display: block;
                    }
                    .dashboard-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div >
    );
};

export default DashboardLayout;
