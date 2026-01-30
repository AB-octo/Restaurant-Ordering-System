import React from 'react';
import { Home, TrendingUp, Users, Calendar } from 'lucide-react';

const Dashboard = () => {
    const stats = [
        { label: 'Total Orders', value: '124', icon: Home, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Total Spent', value: 'Nrs. 1,250', icon: TrendingUp, color: 'text-teal-600', bg: 'bg-teal-100' },
        { label: 'Favorite Dish', value: 'Thai Seafood', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
        { label: 'Next Visit', value: 'Oct 12', icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    return (
        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
            <h2 className="text-3xl font-black text-gray-900 mb-8 uppercase italic tracking-tighter">Your Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                            <stat.icon size={24} />
                        </div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                        <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-black text-gray-900 mb-6 uppercase tracking-tight">Recent Activity</h3>
                    <div className="space-y-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex gap-4 items-center">
                                <div className="w-2 h-2 rounded-full bg-teal-500"></div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-gray-900">Ordered Spicy Shrimp Rice</p>
                                    <p className="text-xs text-gray-400 font-medium">Bounty Catch Branch 1 • 2 hours ago</p>
                                </div>
                                <p className="text-sm font-black text-teal-600">Nrs. 24.00</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-teal-900 p-8 rounded-3xl shadow-xl shadow-teal-900/20 text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-xl font-black mb-2 uppercase italic">Special Offer!</h3>
                        <p className="text-teal-200 text-sm mb-6 max-w-[200px] font-medium">Get 20% off on your next seafood platter order.</p>
                        <button className="bg-white text-teal-900 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-50 transition-colors">Claim Now</button>
                    </div>
                    <div className="absolute -right-8 -bottom-8 opacity-10">
                        <TrendingUp size={160} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
