// src/config/RoutesConfig.jsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import User from '../pages/User';
import Post from '../pages/Post';

export default function RoutesConfig() {
    return (
        <Routes>
            <Route path='/' element={<Dashboard />} />
            <Route path='/user/:id' element={<User />} />
            <Route path='/post/:id' element={<Post />} />
        </Routes>
    );
}
