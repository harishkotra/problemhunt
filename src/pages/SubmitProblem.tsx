import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const SubmitProblem: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{ title?: string, description?: string }>({});

    // Protected route check
    if (!user) {
        return <div style={{ textAlign: 'center', marginTop: '3rem' }}>Please login to post.</div>;
    }

    const validate = () => {
        const newErrors: { title?: string, description?: string } = {};

        if (title.trim().length < 5) newErrors.title = 'Title must be at least 5 characters';
        if (title.trim().length > 100) newErrors.title = 'Title must be less than 100 characters';

        if (description.trim().length < 20) newErrors.description = 'Description must be at least 20 characters to be meaningful';
        if (description.trim().length > 2000) newErrors.description = 'Description must be less than 2000 characters';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setLoading(true);

        try {
            const { error } = await supabase.from('problems').insert([
                {
                    title: title.trim(),
                    description: description.trim(),
                    user_id: user.id
                }
            ]);

            if (error) throw error;
            navigate('/');
        } catch (error) {

            alert('Failed to post problem');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Post a Problem</h1>

            <form onSubmit={handleSubmit} className="card">
                <div style={{ marginBottom: '1.5rem' }}>
                    <label className="label" htmlFor="title">Title</label>
                    <input
                        id="title"
                        className="input"
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            if (errors.title) setErrors({ ...errors, title: undefined });
                        }}
                        placeholder="e.g. Managing subscription fatigue"
                        maxLength={100}
                        required
                        style={{ fontSize: '1.1rem', fontWeight: '500', borderColor: errors.title ? '#ef4444' : undefined }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                        <div style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.title}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{title.length}/100</div>
                    </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label className="label" htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        className="input"
                        rows={6}
                        value={description}
                        onChange={(e) => {
                            setDescription(e.target.value);
                            if (errors.description) setErrors({ ...errors, description: undefined });
                        }}
                        placeholder="Describe the problem in detail. Who faces it? When does it happen?"
                        required
                        style={{ resize: 'vertical', borderColor: errors.description ? '#ef4444' : undefined }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                        <div style={{ color: '#ef4444', fontSize: '0.75rem' }}>{errors.description}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{description.length}/2000</div>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button type="button" onClick={() => navigate('/')} className="btn btn-ghost">Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Posting...' : 'Post Problem'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SubmitProblem;
