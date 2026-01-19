import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { ArrowBigUp, User as UserIcon } from 'lucide-react';

const ProblemDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { user } = useAuth();

    const [problem, setProblem] = useState<any>(null);
    const [comments, setComments] = useState<any[]>([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [upvoted, setUpvoted] = useState(false);
    const [voteCount, setVoteCount] = useState(0);

    useEffect(() => {
        if (id) {
            fetchProblem();
            fetchComments();
            if (user) checkUpvote();
        }
    }, [id, user]);

    const fetchProblem = async () => {
        const { data } = await supabase
            .from('problems')
            .select('*, profiles(username, avatar_url)')
            .eq('id', id)
            .single();

        if (data) {
            setProblem(data);
            // Get upvote count
            const { count } = await supabase.from('upvotes').select('*', { count: 'exact', head: true }).eq('problem_id', id);
            setVoteCount(count || 0);
        }
        setLoading(false);
    };

    const fetchComments = async () => {
        const { data } = await supabase
            .from('comments')
            .select('*, profiles(username, avatar_url)')
            .eq('problem_id', id)
            .order('created_at', { ascending: true });

        if (data) setComments(data);
    };

    const checkUpvote = async () => {
        const { data } = await supabase.from('upvotes').select('*').eq('problem_id', id).eq('user_id', user!.id).maybeSingle();
        setUpvoted(!!data);
    };

    const handleUpvote = async () => {
        if (!user) return alert('Login to upvote');

        if (upvoted) {
            // Remove upvote
            await supabase.from('upvotes').delete().match({ problem_id: id, user_id: user.id });
            setVoteCount(c => c - 1);
            setUpvoted(false);
        } else {
            // Add upvote
            await supabase.from('upvotes').insert({ problem_id: id, user_id: user.id });
            setVoteCount(c => c + 1);
            setUpvoted(true);
        }
    };

    const handleComment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        const content = newComment.trim();
        if (!content) return;

        if (content.length < 2) return alert('Comment too short');
        if (content.length > 500) return alert('Comment too long (max 500 chars)');

        const { error } = await supabase.from('comments').insert({
            problem_id: id,
            user_id: user.id,
            content: newComment
        });

        if (!error) {
            setNewComment('');
            fetchComments();
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!problem) return <div>Problem not found</div>;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                            onClick={handleUpvote}
                            style={{
                                color: upvoted ? 'var(--accent-primary)' : 'var(--text-secondary)',
                                display: 'flex', flexDirection: 'column', alignItems: 'center'
                            }}
                        >
                            <ArrowBigUp size={32} fill={upvoted ? "currentColor" : "none"} />
                        </button>
                        <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>{voteCount}</span>
                    </div>

                    <div style={{ flex: 1 }}>
                        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>{problem.title}</h1>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                {problem.profiles?.avatar_url ? (
                                    <img src={problem.profiles.avatar_url} style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%' }} />
                                ) : <UserIcon size={16} />}
                                <span>@{problem.profiles?.username || 'user'}</span>
                            </div>
                            <span>{new Date(problem.created_at).toLocaleDateString()}</span>
                        </div>

                        <p style={{ fontSize: '1.1rem', whiteSpace: 'pre-wrap', lineHeight: '1.7' }}>
                            {problem.description}
                        </p>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Discussion ({comments.length})</h3>

                {user && (
                    <form onSubmit={handleComment} style={{ marginBottom: '2rem' }}>
                        <textarea
                            className="input"
                            placeholder="What do you think? Share your thoughts..."
                            value={newComment}
                            onChange={e => setNewComment(e.target.value)}
                            rows={3}
                            maxLength={500}
                            style={{ marginBottom: '0.5rem' }}
                        />
                        <div style={{ textAlign: 'right', fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '1rem' }}>
                            {newComment.length}/500
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <button type="submit" className="btn btn-primary">Post Comment</button>
                        </div>
                    </form>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {comments.map(comment => (
                        <div key={comment.id} className="card" style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>
                                    {comment.profiles?.avatar_url ? (
                                        <img src={comment.profiles.avatar_url} style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%' }} />
                                    ) : <UserIcon size={16} />}
                                    <span>@{comment.profiles?.username || 'user'}</span>
                                </div>
                                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>{new Date(comment.created_at).toLocaleDateString()}</span>
                            </div>
                            <p style={{ color: 'var(--text-secondary)' }}>{comment.content}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProblemDetail;
