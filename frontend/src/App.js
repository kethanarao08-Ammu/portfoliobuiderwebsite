import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import PortfolioForm from './components/PortfolioForm';
import PublicProfile from './components/PublicProfile';

// Helper component to navigate into the router Context
const GetStartedWrapper = () => {
    const navigate = useNavigate();
    return <LandingPage onGetStarted={() => navigate('/register')} />;
};

function App() {
    return (
        <Router>
            <div className="app-container">
                <Navbar />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<GetStartedWrapper />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        {/* The Builder Form */}
                        <Route path="/build" element={<PortfolioForm />} />
                        {/* The Public Shareable Link */}
                        <Route path="/profile/:userId" element={<PublicProfile />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
