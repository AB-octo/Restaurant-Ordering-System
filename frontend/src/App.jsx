import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import Sidebar from './components/Sidebar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import AdminDashboard from './components/AdminDashboard';
import Dashboard from './components/Dashboard';
import Orders from './components/Orders';
import Settings from './components/Settings';
import HelpCenter from './components/HelpCenter';

import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

function App() {
    const { user, loading } = useAuth();
    const location = useLocation();
    const [authView, setAuthView] = useState('login');
    const [activeCategory, setActiveCategory] = useState('All');

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
            </div>
        );
    }

    if (!user) {
        return authView === 'login'
            ? <Login onSwitchToRegister={() => setAuthView('register')} />
            : <Register onSwitchToLogin={() => setAuthView('login')} />;
    }

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden text-[#111827]">
            <Sidebar user={user} />

            <main className="flex-1 flex overflow-hidden">
                <Routes>
                    <Route path="/" element={
                        <>
                            <div className="flex-1 flex flex-col overflow-hidden">
                                <div className="p-6 bg-white border-b border-gray-100 flex items-center justify-between lg:hidden text-teal-600 font-bold">
                                    Foodcode Mobile
                                </div>
                                <ProductList
                                    activeCategory={activeCategory}
                                    onCategoryChange={setActiveCategory}
                                />
                            </div>
                            <Cart user={user} />
                        </>
                    } />

                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/help" element={<HelpCenter />} />

                    <Route path="/admin" element={
                        user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />
                    } />

                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
