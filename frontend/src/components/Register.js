import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
            localStorage.setItem('userInfo', JSON.stringify(res.data));
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="card" style={{ maxWidth: '400px', margin: '4rem auto' }}>
            <h2 className="text-center mb-4">Create Account</h2>
            {error && <div className="error-text text-center mb-4">{error}</div>}
            <form onSubmit={handleSubmit} className="form-group">
                <label>Full Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                <label className="mt-2">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <label className="mt-2">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit" className="btn btn-primary btn-block mt-4">Register</button>
            </form>
            <p className="text-center mt-4">
                Already have an account? <Link to="/login" className="text-primary">Sign in</Link>
            </p>
        </div>
    );
};

export default Register;
