import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Edit2, ExternalLink, Share2, Check } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
    const [portfolio, setPortfolio] = useState(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
            return;
        }

        const fetchPortfolio = async () => {
            try {
                // We will query to see if the user already has a saved portfolio
                const res = await axios.get(`http://localhost:5000/api/portfolio/${userInfo._id}`);
                setPortfolio(res.data);
            } catch (err) {
                // Normal 404 meaning they haven't built one yet
            }
            setLoading(false);
        };

        fetchPortfolio();
    }, [navigate, userInfo]);

    const handleCopyLink = () => {
        const url = `${window.location.origin}/profile/${userInfo._id}`;
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (loading) return <div className="text-center mt-4">Loading Dashboard...</div>;

    return (
        <div className="card" style={{ maxWidth: '800px', margin: '4rem auto' }}>
            <div className="flex-between mb-4">
                <h2>Dashboard</h2>
                <span className="text-secondary">Welcome, {userInfo.name}</span>
            </div>

            {!portfolio ? (
                <div className="text-center py-4">
                    <p className="mb-4">You haven't built your portfolio yet!</p>
                    <Link to="/build" className="btn btn-primary">
                        Start Building
                    </Link>
                </div>
            ) : (
                <div className="portfolio-status bg-primary" style={{ padding: '2rem', borderRadius: '12px', color: 'white' }}>
                    <h3>Your Portfolio is Live!</h3>
                    <p className="mt-2 mb-4" style={{ opacity: 0.9 }}>
                        Share this link with recruiters or clients.
                    </p>
                    <div className="flex-between">
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a
                                href={`/profile/${userInfo._id}`}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-white"
                            >
                                <ExternalLink size={16} /> View Profile
                            </a>
                            <button onClick={handleCopyLink} className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', cursor: 'pointer' }}>
                                {copied ? <Check size={16} /> : <Share2 size={16} />} {copied ? 'Copied!' : 'Copy Link'}
                            </button>
                        </div>
                        <Link to="/build" className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                            <Edit2 size={16} /> Edit Data
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
