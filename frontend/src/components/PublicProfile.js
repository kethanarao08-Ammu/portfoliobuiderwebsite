import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Mail, ExternalLink, Linkedin, Github } from 'lucide-react';

const PublicProfile = () => {
    const { userId } = useParams();
    const [data, setData] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/portfolio/${userId}`);
                setData(res.data);
            } catch (err) {
                setError('Portfolio not found');
            }
        };
        fetchProfile();
    }, [userId]);

    useEffect(() => {
        // Dynamic SEO and Theme Injection
        if (data) {
            document.title = data.seoTitle || `${data.fullName} | Portfolio`;
            let metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) {
                metaDesc.setAttribute('content', data.seoDescription || data.aboutMe || '');
            } else {
                metaDesc = document.createElement('meta');
                metaDesc.name = 'description';
                metaDesc.content = data.seoDescription || data.aboutMe || '';
                document.head.appendChild(metaDesc);
            }

            // Inject dynamic CSS variables to root container
            const root = document.documentElement;
            if (data.themeColor) {
                root.style.setProperty('--primary-color', data.themeColor);
            }
            if (data.fontFamily) {
                root.style.setProperty('--font-family', `"${data.fontFamily}", sans-serif`);
            }
        }
    }, [data]);

    if (error) return <div className="text-center mt-4 text-error">{error}</div>;
    if (!data) return <div className="text-center mt-4">Loading Profile...</div>;

    return (
        <div className={`portfolio-container template-${data.template || 'modern'}`} style={{ maxWidth: '900px', margin: '4rem auto' }}>

            <header className="portfolio-header" style={{
                background: `linear-gradient(135deg, var(--primary-color), #334155)`,
                padding: data.template === 'minimal' ? '2rem 1rem' : '4rem 2rem',
                borderRadius: data.template === 'modern' ? '16px' : '0px',
                textAlign: data.template === 'split' ? 'left' : 'center'
            }}>
                <h1>{data.fullName}</h1>
                {data.skills && data.skills.length > 0 && (
                    <p style={{ marginTop: '0.5rem', opacity: 0.9 }}>{data.skills.slice(0, 4).join(' • ')}</p>
                )}

                <div className="social-links" style={{ justifyContent: data.template === 'split' ? 'flex-start' : 'center' }}>
                    {data.email && (
                        <a href={`mailto:${data.email}`}>
                            <Mail size={18} /> Email
                        </a>
                    )}
                    {data.linkedin && (
                        <a href={data.linkedin} target="_blank" rel="noopener noreferrer">
                            <Linkedin size={18} /> LinkedIn
                        </a>
                    )}
                    {data.github && (
                        <a href={data.github} target="_blank" rel="noopener noreferrer">
                            <Github size={18} /> GitHub
                        </a>
                    )}
                </div>
            </header>

            <div className="preview-grid mt-4">
                <div className="left-column">
                    {data.aboutMe && (
                        <section className="preview-section mb-4">
                            <h2>About Me</h2>
                            <p style={{ whiteSpace: 'pre-wrap', color: 'var(--text-secondary)' }}>{data.aboutMe}</p>
                        </section>
                    )}

                    {data.skills && data.skills.length > 0 && (
                        <section className="preview-section mb-4">
                            <h2>Skills & Technologies</h2>
                            <div className="skills-list">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="skill-tag" style={{
                                        backgroundColor: 'var(--bg-color)',
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--primary-color)'
                                    }}>{skill}</span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="right-column">

                    {/* DYNAMIC STRUCTURED PROJECTS */}
                    {data.projects && data.projects.length > 0 && (
                        <section className="preview-section mb-4">
                            <h2>Featured Projects</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {data.projects.map((project, idx) => (
                                    <div key={idx} style={{
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '8px',
                                        padding: '1.5rem',
                                        boxShadow: 'var(--shadow-sm)'
                                    }}>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>{project.title}</h3>
                                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', whiteSpace: 'pre-wrap' }}>{project.description}</p>

                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            {project.liveLink && (
                                                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '500' }}>
                                                    <ExternalLink size={16} color="var(--primary-color)" /> Live Demo
                                                </a>
                                            )}
                                            {project.githubLink && (
                                                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '500' }}>
                                                    <Github size={16} color="var(--primary-color)" /> Source Code
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.experience && (
                        <section className="preview-section mb-4">
                            <h2>Experience</h2>
                            <div className="timeline-item">
                                <p>{data.experience}</p>
                            </div>
                        </section>
                    )}

                    {data.education && (
                        <section className="preview-section mb-4">
                            <h2>Education</h2>
                            <div className="timeline-item">
                                <p>{data.education}</p>
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PublicProfile;
