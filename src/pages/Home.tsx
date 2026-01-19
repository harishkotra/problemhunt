import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ArrowBigUp, MessageSquare } from 'lucide-react';

interface Problem {
    id: string;
    title: string;
    description: string;
    created_at: string;
    profiles: {
        username: string;
        avatar_url: string | null;
    };
    upvotes_count?: number; // Approximate
    comments_count?: number; // Approximate
}

const Home: React.FC = () => {
    const { user } = useAuth();
    const [problems, setProblems] = useState<Problem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProblems();
    }, []);

    const fetchProblems = async () => {
        try {
            // For simplicity, we just fetch problems and their authors. 
            // Counts would ideally be count aggregates or subqueries.
            // We'll just fetch raw data and map it for this MVP.
            const { data, error } = await supabase
                .from('problems')
                .select(`
          *,
          profiles (username, avatar_url)
        `)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setProblems(data || []);
        } catch (error) {

        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading problems...</div>;
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <section style={{ textAlign: 'center', padding: '4rem 1rem', marginBottom: '3rem', borderBottom: '1px solid var(--border-color)' }}>
                <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1.25rem', lineHeight: 1.1 }}>
                    <span style={{ color: 'var(--accent-primary)' }}>Product Hunt</span>, but for <br />
                    <span style={{ color: 'white' }}>Problems.</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2rem', lineHeight: 1.6 }}>
                    Most startups fail because they solve validation-less problems.
                    ProblemHunt helps you find <strong style={{ color: 'white' }}>burning problems</strong> people are
                    actually facing, so you can build solutions that matter.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    {user ? (
                        <Link to="/submit" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.875rem 1.75rem' }}>
                            Post a Problem
                        </Link>
                    ) : (
                        <Link to="/login" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.875rem 1.75rem' }}>
                            Start Hunting
                        </Link>
                    )}
                    <a href="#feed" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '0.875rem 1.75rem' }}>
                        Browse Feed
                    </a>
                </div>
            </section>

            <header id="feed" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Trending Now</h2>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Top Rated Today</div>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {problems.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <p style={{ marginBottom: '1rem' }}>No problems posted yet.</p>
                        <Link to="/submit" className="btn btn-primary">Be the first to post</Link>
                    </div>
                ) : (
                    problems.map((problem) => (
                        <Link key={problem.id} to={`/problem/${problem.id}`} className="card" style={{ display: 'flex', gap: '1rem', textDecoration: 'none' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0.5rem', minWidth: '3rem' }}>
                                <ArrowBigUp size={24} color="var(--text-secondary)" />
                                <span style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>-</span>
                            </div>

                            <div style={{ flex: 1 }}>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>{problem.title}</h2>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {problem.description}
                                </p>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        {problem.profiles?.avatar_url && (
                                            <img src={problem.profiles.avatar_url} style={{ width: '1.25rem', height: '1.25rem', borderRadius: '50%' }} />
                                        )}
                                        <span>@{problem.profiles?.username || 'user'}</span>
                                    </div>
                                    <span>•</span>
                                    <span>{new Date(problem.created_at).toLocaleDateString()}</span>
                                    <div style={{ flex: 1 }}></div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <MessageSquare size={14} />
                                        <span>Discuss</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};

export default Home;
