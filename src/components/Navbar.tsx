import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Plus, LogOut, User } from 'lucide-react';

const Navbar: React.FC = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await signOut();
        navigate('/');
    };

    return (
        <nav className="glass sticky top-0 z-50 animate-fade-in" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
            <div className="container" style={{ height: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--accent-primary)' }}>Problem</span>Hunt
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {user ? (
                        <>
                            <Link to="/submit" className="btn btn-primary" style={{ fontSize: '0.875rem' }}>
                                <Plus size={16} />
                                <span className="hidden-mobile">Post Problem</span>
                            </Link>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '0.5rem' }}>
                                {user.user_metadata.avatar_url ? (
                                    <img
                                        src={user.user_metadata.avatar_url}
                                        alt={user.user_metadata.username}
                                        style={{ width: '2rem', height: '2rem', borderRadius: '50%' }}
                                    />
                                ) : (
                                    <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', backgroundColor: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <User size={16} />
                                    </div>
                                )}
                                <button onClick={handleSignOut} className="btn btn-ghost" title="Sign Out">
                                    <LogOut size={18} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <Link to="/login" className="btn btn-secondary">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
