import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './context/AuthContext.jsx'

/**
 * 🔍 EMERGENCY DEBUGGING & INITIALIZATION
 * Ensuring the app mounts safely even if elements are missing or modules fail.
 */

console.log('[MindEase] Script execution started');

const initApp = () => {
    console.log('[MindEase] Initialization function triggered');

    const rootElement = document.getElementById('root');

    if (!rootElement) {
        console.error('[MindEase] FATAL: Root container "#root" not found in DOM.');
        document.body.innerHTML = `
            <div style="padding: 40px; font-family: sans-serif; text-align: center; color: #444;">
                <h1 style="color: #6C63FF;">App Mount Failed</h1>
                <p>The root container was not found. Please check your index.html.</p>
                <div style="margin-top: 20px; font-size: 14px; opacity: 0.7;">Error Code: DOM_ROOT_MISSING</div>
            </div>
        `;
        return;
    }

    try {
        console.log('[MindEase] Attempting to create React root...');
        const root = ReactDOM.createRoot(rootElement);

        console.log('[MindEase] Rendering App component...');
        root.render(
            <React.StrictMode>
                <AuthProvider>
                    <App />
                </AuthProvider>
            </React.StrictMode>
        );
        console.log('[MindEase] React render called successfully');

    } catch (err) {
        console.error('[MindEase] React Mount Error:', err);
        rootElement.innerHTML = `
            <div style="padding: 2rem; color: #E53E3E; background: #FFF5F5; border-radius: 12px; margin: 2rem;">
                <h1>Component Crash</h1>
                <p>A fatal error occurred during the initial render.</p>
                <pre style="background: white; padding: 1rem; border-radius: 8px; overflow: auto; border: 1px solid #FED7D7;">${err.stack || err.message}</pre>
                <button onclick="window.location.reload()" style="background: #6C63FF; color: white; padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer; margin-top: 1rem;">Retry Loading</button>
            </div>
        `;
    }
};

// Global Error Catching
window.onerror = function (msg, url, line, col, error) {
    console.error('[MindEase Global Error]:', msg, 'at', url, ':', line, ':', col, error);
    if (!document.getElementById('root')?.innerHTML) {
        document.body.innerHTML = `
            <div style="padding: 3rem; font-family: sans-serif; max-width: 600px; margin: 0 auto; line-height: 1.6;">
                <h1 style="color: #E53E3E; font-size: 2.5rem; margin-bottom: 1rem;">Something went wrong</h1>
                <p style="font-size: 1.1rem; color: #4A5568;">The application failed to start due to a technical error.</p>
                <div style="background: #F7FAFC; padding: 1.5rem; border-radius: 12px; border: 1px solid #E2E8F0; margin: 2rem 0;">
                    <code style="color: #E53E3E; font-weight: bold;">${msg}</code>
                    <pre style="font-size: 0.8rem; margin-top: 10px; color: #718096; white-space: pre-wrap;">${error?.stack || 'No stack trace available'}</pre>
                </div>
                <button onclick="window.location.reload()" style="background: #6C63FF; color: white; padding: 14px 28px; border: none; border-radius: 12px; cursor: pointer; font-weight: bold; font-size: 1.1rem;">Try Reloading Page</button>
            </div>
        `;
    }
};

window.onunhandledrejection = function (event) {
    console.error('[MindEase Unhandled Promise]:', event.reason);
};

// Start initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
