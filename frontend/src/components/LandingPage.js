import React from 'react';
import { Layout, Palette, Code, Zap, Share2, Globe } from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section text-center">
                <h1 className="hero-title">
                    Build Your Professional Portfolio<br />
                    <span className="text-primary">In Minutes</span>
                </h1>
                <p className="hero-subtitle">
                    Create stunning portfolio websites without coding. Choose from beautiful templates, customize colors and fonts, and showcase your projects professionally.
                </p>
                <button onClick={onGetStarted} className="btn btn-primary btn-large mx-auto mt-4">
                    Start Building for Free
                </button>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <h2 className="text-center mb-4 features-title">Everything You Need to Stand Out</h2>
                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon bg-primary">
                            <Layout size={24} color="white" />
                        </div>
                        <h3>Beautiful Templates</h3>
                        <p>Choose from professionally designed templates that look great on any device.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon bg-primary">
                            <Palette size={24} color="white" />
                        </div>
                        <h3>Easy Customization</h3>
                        <p>Customize colors, fonts, and layouts to match your personal brand.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon bg-primary">
                            <Code size={24} color="white" />
                        </div>
                        <h3>Project Showcase</h3>
                        <p>Display your projects with images, descriptions, and live demo links.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon bg-primary">
                            <Zap size={24} color="white" />
                        </div>
                        <h3>Lightning Fast</h3>
                        <p>Your portfolio loads instantly with optimized performance.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon bg-primary">
                            <Share2 size={24} color="white" />
                        </div>
                        <h3>Easy Sharing</h3>
                        <p>Get a custom URL to share your portfolio with anyone, anywhere.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon bg-primary">
                            <Globe size={24} color="white" />
                        </div>
                        <h3>SEO Optimized</h3>
                        <p>Built-in SEO features help your portfolio get discovered online.</p>
                    </div>

                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section text-center">
                <h2>Ready to Build Your Portfolio?</h2>
                <p className="mb-4">Join thousands of professionals showcasing their work</p>
                <button onClick={onGetStarted} className="btn btn-white btn-large mx-auto">
                    Get Started Now
                </button>
            </section>
        </div>
    );
};

export default LandingPage;
