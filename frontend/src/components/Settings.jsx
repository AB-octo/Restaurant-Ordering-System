import React from 'react';
import { User, Bell, Shield, Smartphone, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
    const { user, logout } = useAuth();

    return (
        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto font-sans">
            <h2 className="text-3xl font-black text-gray-900 mb-8 uppercase italic tracking-tighter">Account Settings</h2>

            <div className="max-w-2xl bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-10">
                    <div className="flex items-center gap-6 mb-12">
                        <div className="w-24 h-24 bg-teal-100 rounded-[2rem] flex items-center justify-center text-teal-700 font-black text-3xl uppercase shadow-inner">
                            {user?.name?.substring(0, 2)}
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-gray-900 mb-1">{user?.name}</h3>
                            <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">{user?.role} Account</p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        {[
                            { icon: User, label: 'Personal Information', desc: 'Manage your profile and display name' },
                            { icon: Bell, label: 'Notifications', desc: 'Configure how you receive updates' },
                            { icon: Shield, label: 'Security', desc: 'Update password and clear sessions' },
                            { icon: Smartphone, label: 'Device Management', desc: 'Control which devices can access your account' },
                        ].map((item, i) => (
                            <div key={i} className="group flex items-center justify-between p-5 rounded-2xl hover:bg-gray-50 transition-all cursor-pointer border border-transparent hover:border-gray-100">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-teal-600 transition-colors shadow-sm">
                                        <item.icon size={22} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-gray-900 tracking-tight">{item.label}</p>
                                        <p className="text-xs text-gray-400 font-medium">{item.desc}</p>
                                    </div>
                                </div>
                                <span className="text-gray-300 group-hover:translate-x-1 transition-transform">→</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 pt-10 border-t border-gray-100">
                        <button
                            onClick={logout}
                            className="w-full group flex items-center justify-center gap-3 p-5 rounded-3xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all font-black uppercase tracking-widest text-xs"
                        >
                            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                            Sign Out of Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
