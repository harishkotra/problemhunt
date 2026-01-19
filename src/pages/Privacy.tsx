import React from 'react';

const Privacy: React.FC = () => {
    return (
        <div className="container" style={{ maxWidth: '800px', padding: '2rem 1.5rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Privacy Policy</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Last updated: {new Date().toLocaleDateString()}</p>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>1. Information We Collect</h2>
                <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                    <strong>Authentication Data:</strong> We use Supabase Authentication. When you sign in via Magic Link, we collect your email address to identify you and manage your session.
                    <br /><br />
                    <strong>User Profile:</strong> We create a public profile linked to your user account, which may contain a username, avatar, and other public info you choose to provide.
                    <br /><br />
                    <strong>Content:</strong> Any problems or comments you post are public and stored in our database.
                </p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>2. How We Use Your Information</h2>
                <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                    We use your information solely to provide and improve the functionality of ProblemHunt. We do not sell your personal data to third parties.
                </p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>3. Analytics</h2>
                <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                    We use Vercel Analytics to understand general usage patterns (e.g., page views, visitor countries) to improve the website's performance. This data is anonymized.
                </p>
            </section>

            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>4. Contact Us</h2>
                <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                    If you have any questions about this Privacy Policy, please open an issue in our GitHub repository.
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

export default Privacy;
