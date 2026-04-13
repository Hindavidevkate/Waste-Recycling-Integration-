import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {
    const token = sessionStorage.getItem('token');
    const user = JSON.parse(sessionStorage.getItem('user'));

    if (!token || !user) {
        // Not logged in
        return <Navigate to="/login" replace />;
    }

    if (allowedRole && user.role !== allowedRole) {
        // Role mismatch
        // Redirect to their own dashboard or home
        const roleRedirects = {
            admin: '/admin',
            producer: '/producer',
            transporter: '/transporter',
            recycler: '/recycler',
            buyer: '/recycler'
        };

        return <Navigate to={roleRedirects[user.role] || '/'} replace />;
    }

    return children;
};

export default ProtectedRoute;
