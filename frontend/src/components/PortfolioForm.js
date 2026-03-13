import React, { useState, useEffect } from 'react';
import { User, Briefcase, GraduationCap, Code, Palette, Settings, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const PortfolioForm = () => {
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('personal');

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        aboutMe: '',
        skills: '',
        education: '',
        experience: '',
        linkedin: '',
        github: '',
        // Advanced Features
        projects: [{ title: '', description: '', liveLink: '', githubLink: '' }], // Initially 1 empty project
        template: 'modern',
        themeColor: '#6366f1',
        fontFamily: 'Inter',
        seoTitle: '',
        seoDescription: ''
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
        } else {
            // Pre-hydrate form if they already have a portfolio
            const fetchPortfolio = async () => {
                try {
                    const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                    const res = await axios.get(`http://localhost:5000/api/portfolio/${userInfo._id}`, config);
                    if (res.data) {
                        setFormData({
                            ...res.data,
                            skills: res.data.skills?.join(', ') || '',
                            projects: res.data.projects?.length > 0 ? res.data.projects : [{ title: '', description: '', liveLink: '', githubLink: '' }]
                        });
                    }
                } catch (err) { }
            };
            fetchPortfolio();
        }
    }, [navigate, userInfo]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    // Dynamic Project Handlers
    const handleProjectChange = (index, e) => {
        const { name, value } = e.target;
        const newProjects = [...formData.projects];
        newProjects[index][name] = value;
        setFormData(prev => ({ ...prev, projects: newProjects }));
    };

    const addProject = () => {
        setFormData(prev => ({
            ...prev,
            projects: [...prev.projects, { title: '', description: '', liveLink: '', githubLink: '' }]
        }));
    };

    const removeProject = (index) => {
        const newProjects = formData.projects.filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, projects: newProjects }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.skills.trim()) newErrors.skills = 'Please enter at least one skill';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            setLoading(true);
            try {
                const payload = {
                    ...formData,
                    skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean)
                };
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                await axios.post('http://localhost:5000/api/portfolio', payload, config);
                navigate('/dashboard');
            } catch (err) {
                setErrors({ submit: err.response?.data?.message || 'Failed to save portfolio.' });
            }
            setLoading(false);
        }
    };

    return (
        <div className="card" style={{ maxWidth: '900px', margin: '2rem auto' }}>
            <h2 className="card-title mb-4">
                <Settings size={28} color="var(--primary-color)" /> Complete Your Portfolio
            </h2>

            {/* Custom Tab Navigation */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                <button
                    type="button"
                    className={`btn ${activeTab === 'personal' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveTab('personal')}
                >
                    1. Details & SEO
                </button>
                <button
                    type="button"
                    className={`btn ${activeTab === 'theme' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveTab('theme')}
                >
                    2. Theme & Design
                </button>
                <button
                    type="button"
                    className={`btn ${activeTab === 'projects' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveTab('projects')}
                >
                    3. Projects Showcase
                </button>
            </div>

            {errors.submit && <div className="error-text text-center mb-4 text-error">{errors.submit}</div>}

            <form onSubmit={handleSubmit}>

                {/* TAB 1: PERSONAL & SEO */}
                {activeTab === 'personal' && (
                    <div className="tab-content fade-in">
                        <h3 className="section-header"><User size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Personal Info</h3>
                        <div className="form-grid mt-4">
                            <div className="form-group">
                                <label>Full Name *</label>
                                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="John Doe" />
                                {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                            </div>
                            <div className="form-group">
                                <label>Email *</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                                {errors.email && <span className="error-text">{errors.email}</span>}
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 234 567 8900" />
                            </div>
                            <div className="form-group full-width">
                                <label>Skills * (Comma separated)</label>
                                <input type="text" name="skills" value={formData.skills} onChange={handleChange} placeholder="React, Node.js, CSS..." />
                                {errors.skills && <span className="error-text">{errors.skills}</span>}
                            </div>
                            <div className="form-group full-width">
                                <label>About Me</label>
                                <textarea name="aboutMe" value={formData.aboutMe} onChange={handleChange} placeholder="Brief introduction about yourself..." />
                            </div>
                            <div className="form-group full-width">
                                <label><GraduationCap size={16} style={{ display: 'inline', verticalAlign: 'middle' }} /> Education</label>
                                <textarea name="education" value={formData.education} onChange={handleChange} />
                            </div>
                            <div className="form-group full-width">
                                <label><Briefcase size={16} style={{ display: 'inline', verticalAlign: 'middle' }} /> Experience</label>
                                <textarea name="experience" value={formData.experience} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>LinkedIn URL</label>
                                <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>GitHub URL</label>
                                <input type="url" name="github" value={formData.github} onChange={handleChange} />
                            </div>
                        </div>

                        <h3 className="section-header mt-4">SEO Optimization</h3>
                        <div className="form-grid mt-4">
                            <div className="form-group full-width">
                                <label>SEO Document Title</label>
                                <input type="text" name="seoTitle" value={formData.seoTitle} onChange={handleChange} placeholder="John Doe | Full Stack Developer" />
                            </div>
                            <div className="form-group full-width">
                                <label>SEO Meta Description</label>
                                <textarea name="seoDescription" value={formData.seoDescription} onChange={handleChange} placeholder="Hire John Doe, an expert React developer..." style={{ minHeight: '80px' }} />
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB 2: THEME & DESIGN */}
                {activeTab === 'theme' && (
                    <div className="tab-content fade-in">
                        <h3 className="section-header"><Palette size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Theme Customization</h3>
                        <div className="form-grid mt-4">
                            <div className="form-group">
                                <label>Template Layout</label>
                                <select
                                    name="template"
                                    value={formData.template}
                                    onChange={handleChange}
                                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }}
                                >
                                    <option value="modern">Modern (Centered Header)</option>
                                    <option value="split">Split (Left Sidebar)</option>
                                    <option value="minimal">Minimal (Clean Text)</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Primary Brand Color</label>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <input
                                        type="color"
                                        name="themeColor"
                                        value={formData.themeColor}
                                        onChange={handleChange}
                                        style={{ width: '50px', height: '40px', padding: '0', cursor: 'pointer', border: 'none', borderRadius: '8px' }}
                                    />
                                    <span style={{ fontFamily: 'monospace' }}>{formData.themeColor}</span>
                                </div>
                            </div>
                            <div className="form-group full-width">
                                <label>Font Family</label>
                                <select
                                    name="fontFamily"
                                    value={formData.fontFamily}
                                    onChange={handleChange}
                                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }}
                                >
                                    <option value="Inter">Inter (Sans Serif)</option>
                                    <option value="Roboto">Roboto (Sans Serif)</option>
                                    <option value="Lora">Lora (Serif)</option>
                                    <option value="Outfit">Outfit (Modern)</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB 3: DYNAMIC PROJECTS */}
                {activeTab === 'projects' && (
                    <div className="tab-content fade-in">
                        <div className="flex-between section-header">
                            <h3><Code size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Project Showcase</h3>
                            <button type="button" onClick={addProject} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>
                                <Plus size={16} /> Add Project
                            </button>
                        </div>

                        <div className="mt-4">
                            {formData.projects.map((project, index) => (
                                <div key={index} style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid #e2e8f0' }}>
                                    <div className="flex-between mb-4">
                                        <h4 style={{ margin: 0 }}>Project #{index + 1}</h4>
                                        {formData.projects.length > 1 && (
                                            <button type="button" onClick={() => removeProject(index)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                    </div>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Project Title *</label>
                                            <input type="text" name="title" value={project.title} onChange={(e) => handleProjectChange(index, e)} required />
                                        </div>
                                        <div className="form-group full-width">
                                            <label>Description *</label>
                                            <textarea name="description" value={project.description} onChange={(e) => handleProjectChange(index, e)} style={{ minHeight: '80px' }} required />
                                        </div>
                                        <div className="form-group">
                                            <label>Live URL (Optional)</label>
                                            <input type="url" name="liveLink" value={project.liveLink} onChange={(e) => handleProjectChange(index, e)} />
                                        </div>
                                        <div className="form-group">
                                            <label>GitHub URL (Optional)</label>
                                            <input type="url" name="githubLink" value={project.githubLink} onChange={(e) => handleProjectChange(index, e)} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-4 flex-between" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                    <p className="text-secondary" style={{ fontSize: '0.875rem' }}>Review all tabs before saving.</p>
                    <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
                        {loading ? 'Saving...' : 'Save Portfolio Profile'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PortfolioForm;
