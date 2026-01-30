import React from 'react';
import { Mail, MessageSquare, Phone, BookOpen, Search } from 'lucide-react';

const HelpCenter = () => {
    return (
        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
            <h2 className="text-3xl font-black text-gray-900 mb-8 uppercase italic tracking-tighter">Help Center</h2>

            <div className="bg-teal-900 rounded-[3rem] p-12 text-center text-white mb-12 relative overflow-hidden shadow-2xl shadow-teal-900/20">
                <div className="relative z-10 max-w-lg mx-auto">
                    <h3 className="text-3xl font-black mb-4 uppercase italic tracking-tight">How can we help?</h3>
                    <p className="text-teal-200 mb-8 font-medium">Search our documentation or contact our 24/7 support team.</p>
                    <div className="relative">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-teal-900 opacity-50" size={20} />
                        <input
                            type="text"
                            placeholder="Type your question here..."
                            className="w-full bg-white rounded-3xl px-16 py-5 text-teal-900 focus:outline-none shadow-xl font-bold placeholder:text-teal-900 placeholder:opacity-30"
                        />
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-teal-800 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-800 rounded-full translate-y-1/2 -translate-x-1/2 opacity-20 blur-3xl"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {[
                    { icon: BookOpen, label: 'Documentation', desc: 'Read guides and tutorials', color: 'bg-blue-100 text-blue-600' },
                    { icon: MessageSquare, label: 'Live Chat', desc: 'Average response: 2m', color: 'bg-teal-100 text-teal-600' },
                    { icon: Mail, label: 'Email Support', desc: 'Direct access to experts', color: 'bg-purple-100 text-purple-600' },
                ].map((item, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50 hover:shadow-xl transition-all cursor-pointer group">
                        <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
                            <item.icon size={28} />
                        </div>
                        <h4 className="text-lg font-black text-gray-900 mb-2 uppercase tracking-tight">{item.label}</h4>
                        <p className="text-sm text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm">
                <h3 className="text-xl font-black text-gray-900 mb-8 uppercase tracking-widest text-center italic">Frequently Asked Questions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                    {[
                        "How do I track my order?",
                        "What payment methods are accepted?",
                        "How do I cancel my order?",
                        "Is there a loyalty program?",
                        "How do I apply a promo code?",
                        "Where can I find my receipts?"
                    ].map((q, i) => (
                        <div key={i} className="flex items-center justify-between p-4 border-b border-gray-50 hover:border-teal-100 transition-colors cursor-pointer group">
                            <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900">{q}</span>
                            <span className="text-gray-300 group-hover:text-teal-500">→</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HelpCenter;
