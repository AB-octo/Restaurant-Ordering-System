import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    ShoppingCart,
    ClipboardList,
    Menu as MenuIcon,
    Settings,
    HelpCircle,
    LogOut,
    ChevronDown
} from 'lucide-react';

const Sidebar = ({ user }) => {
    const { logout } = useAuth();
    const location = useLocation();
    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: ShoppingCart, label: 'Point of Sale', path: '/' },
        { icon: ClipboardList, label: 'Orders', path: '/orders' },
        {
            icon: MenuIcon,
            label: 'Menu Management',
            path: '/admin',
            badge: user?.role === 'admin' ? 8 : null,
            hidden: user?.role !== 'admin'
        },
        { icon: Settings, label: 'Settings', path: '/settings' },
        { icon: HelpCircle, label: 'Help center', path: '/help' },
    ];

    return (
        <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col p-4">
            <div className="flex items-center gap-2 mb-8 px-2">
                <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <span className="text-xl font-bold">Foodcode</span>
            </div>

            <div className="mb-6 px-2">
                <p className="text-xs text-gray-500 uppercase font-semibold mb-2">Current restaurant</p>
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50 border border-gray-200">
                    <div>
                        <p className="text-sm font-bold">Bounty Catch Branch 1</p>
                        <p className="text-xs text-gray-500">Indah Kapuk beach, Jakarta</p>
                    </div>
                    <ChevronDown size={16} />
                </div>
            </div>

            <nav className="flex-1">
                {menuItems
                    .filter(item => !item.hidden)
                    .filter(item => {
                        const isAdminRoute = location.pathname.startsWith('/admin');
                        if (isAdminRoute) {
                            // On Admin side, ONLY show Menu Management
                            return item.view === 'admin' || item.path === '/admin';
                        } else {
                            // On Customer side, show everything EXCEPT Menu Management
                            return item.view !== 'admin' && item.path !== '/admin';
                        }
                    })
                    .map((item, index) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={index}
                                to={item.path}
                                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors mb-1 ${isActive ? 'bg-teal-50 text-teal-600' : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <item.icon size={20} />
                                    <span className="font-medium">{item.label}</span>
                                </div>
                                {item.badge && (
                                    <span className="bg-teal-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
            </nav>

            <div className="mt-auto border-t border-gray-100 pt-6">
                <div className="flex items-center gap-3 mb-4 px-2">
                    <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center text-teal-700 font-bold text-sm uppercase">
                        {user?.name?.substring(0, 2)}
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-bold truncate">{user?.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{user?.role}</p>
                    </div>
                </div>
                <div
                    onClick={logout}
                    className="flex items-center gap-3 p-3 text-red-500 cursor-pointer hover:bg-red-50 rounded-xl transition-all font-bold text-sm"
                >
                    <LogOut size={20} />
                    <span>Sign out</span>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
