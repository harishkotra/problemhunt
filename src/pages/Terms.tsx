import React from 'react';

const Terms: React.FC = () => {
    return (
        <div className="container" style={{ maxWidth: '800px', padding: '2rem 1.5rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Terms of Service</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Last updated: {new Date().toLocaleDateString()}</p>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>1. Introduction</h2>
                <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                    Welcome to ProblemHunt. By accessing or using our website, you agree to be bound by these terms. If you disagree with any part of the terms, you may not access the service.
                </p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>2. User Content</h2>
                <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                    You are responsible for the content (problems, comments, profiles) you post. By posting content, you grant us a license to use, modify, publicly perform, publicly display, reproduce, and distribute such content on and through the service.
                </p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>3. Prohibited Activities</h2>
                <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                    You agree not to engage in any of the following prohibited activities:
                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                        <li>Posting spam or automated content.</li>
                        <li>Harassing, bullying, or threatening other users.</li>
                        <li>Posting content that is illegal or violates intellectual property rights.</li>
                    </ul>
                </p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>4. Contact & Support</h2>
                <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                    For any questions, concerns, or feedback regarding these terms, please open an issue in our GitHub repository. We do not provide support via email.
                </p>
                <a
                    href="https://github.com/harishkotra/problemhunt/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}
                >
                    Open a GitHub Issue
                </a>
            </section>
        </div>
    );
};

export default Terms;
