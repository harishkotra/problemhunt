import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const Layout: React.FC = () => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1, padding: '2rem 0' }}>
                <div className="container">
                    <Outlet />
                </div>
            </main>
            <footer style={{ borderTop: '1px solid var(--border-color)', padding: '2rem 0', textAlign: 'center', color: 'var(--text-tertiary)' }}>
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} ProblemHunt. Find problems to solve.</p>
                    <div style={{ marginTop: '0.5rem', fontSize: '0.875rem', display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center' }}>
                        <a href="/terms">Terms</a>
                        <span style={{ opacity: 0.3 }}>|</span>
                        <a href="/privacy">Privacy</a>
                        <span style={{ opacity: 0.3 }}>|</span>
                        <span>Built by <a href="https://github.com/harishkotra" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-primary)' }}>Harish Kotra</a></span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
