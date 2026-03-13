import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Edit2 } from 'lucide-react';

const PortfolioPreview = ({ data, onEdit }) => {
    if (!data) return null;

    return (
        <div className="portfolio-container" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="flex-between mb-4">
                <button onClick={onEdit} className="btn btn-secondary">
                    <Edit2 size={16} /> Edit Portfolio
                </button>
            </div>

            <header className="portfolio-header">
                <h1>{data.fullName}</h1>
                {data.skills && data.skills.length > 0 && (
                    <p>{data.skills.slice(0, 3).join(' • ')}</p>
                )}

                <div className="social-links">
                    {data.email && (
                        <a href={`mailto:${data.email}`}>
                            <Mail size={18} /> Email
                        </a>
                    )}
                    {data.phone && (
                        <a href={`tel:${data.phone}`}>
                            <Phone size={18} /> Call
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

            <div className="preview-grid">
                {/* Left Column (About & Skills) */}
                <div className="left-column">
                    {data.aboutMe && (
                        <section className="preview-section mb-4">
                            <h2>About Me</h2>
                            <p style={{ whiteSpace: 'pre-wrap', color: 'var(--text-secondary)' }}>{data.aboutMe}</p>
                        </section>
                    )}

                    {data.skills && data.skills.length > 0 && (
                        <section className="preview-section mb-4">
                            <h2>Skills</h2>
                            <div className="skills-list">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column (Experience, Projects, Education) */}
                <div className="right-column">
                    {data.experience && (
                        <section className="preview-section mb-4">
                            <h2>Experience</h2>
                            <div className="timeline-item">
                                <p>{data.experience}</p>
                            </div>
                        </section>
                    )}

                    {data.projects && (
                        <section className="preview-section mb-4">
                            <h2>Projects</h2>
                            <div className="timeline-item">
                                <p>{data.projects}</p>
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

export default PortfolioPreview;
