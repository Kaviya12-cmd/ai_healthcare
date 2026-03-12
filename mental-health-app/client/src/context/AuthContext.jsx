import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLoggedIn = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    // Ideally verify token with backend, but for speed we decode/assume valid if existing
                    // Better: fetch profile
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    // const res = await axios.get('/api/auth/me'); // If we had this endpoint

                    // Decode from localstorage if we stored user info 
                    const userData = JSON.parse(localStorage.getItem('user'));
                    setUser(userData);
                } catch (error) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                }
            }
            setLoading(false);
        };
        checkLoggedIn();
    }, []);

    const login = async (mobile, password) => {
        const res = await axios.post('/api/auth/login', { mobile, password });

        // Retrieve name from localStorage if it exists for this mobile
        const storedNames = JSON.parse(localStorage.getItem('mindease_names') || '{}');
        const name = storedNames[mobile] || 'User';

        const userData = { ...res.data, name };
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(userData));
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        setUser(userData);
    };

    const signup = async (mobile, password, name) => {
        const res = await axios.post('/api/auth/signup', { mobile, password });

        // Store name in a dedicated map in localStorage to persist across logins
        const storedNames = JSON.parse(localStorage.getItem('mindease_names') || '{}');
        storedNames[mobile] = name;
        localStorage.setItem('mindease_names', JSON.stringify(storedNames));

        const userData = { ...res.data, name };
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(userData));
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        delete axios.defaults.headers.common['Authorization'];
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {loading ? (
                <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ border: '4px solid #f3f3f3', borderTop: '4px solid #6c63ff', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', margin: '0 auto 10px' }}></div>
                        <p>Loading MindEase...</p>
                    </div>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            ) : children}
        </AuthContext.Provider>
    );
};
