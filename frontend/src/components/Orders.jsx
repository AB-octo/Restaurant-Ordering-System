import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL, BASE_URL } from '../constants';
import { Clock, CheckCircle, ChefHat, Package } from 'lucide-react';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/orders`);
                setOrders(response.data);
            } catch (error) {
                console.error("Error fetching orders", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
        </div>
    );

    return (
        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
            <h2 className="text-3xl font-black text-gray-900 mb-8 uppercase italic tracking-tighter">Your Orders</h2>

            <div className="space-y-6">
                {orders.length === 0 ? (
                    <div className="bg-white p-12 rounded-3xl border border-gray-100 text-center">
                        <Package size={48} className="mx-auto text-gray-200 mb-4" />
                        <p className="text-gray-400 font-bold">You haven't placed any orders yet.</p>
                    </div>
                ) : orders.map(order => (
                    <div key={order.id} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-8 pb-4 flex items-center justify-between border-b border-gray-50 bg-gray-50/30">
                            <div className="flex items-center gap-6">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${order.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                                    order.status === 'Preparing' ? 'bg-blue-100 text-blue-600' :
                                        'bg-green-100 text-green-600'
                                    }`}>
                                    {order.status === 'Pending' ? <Clock size={24} /> : order.status === 'Preparing' ? <ChefHat size={24} /> : <CheckCircle size={24} />}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="font-black text-lg text-gray-900 uppercase">Order #{order.id}</h4>
                                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-lg ${order.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                                            order.status === 'Preparing' ? 'bg-blue-100 text-blue-600' :
                                                'bg-green-100 text-green-600'
                                            }`}>{order.status}</span>
                                    </div>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                                        {new Date(order.created_at).toLocaleDateString()} • {new Date(order.created_at).toLocaleTimeString()}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Amount Paid</p>
                                <p className="text-xl font-black text-teal-600">Nrs. {Number(order.total_amount).toFixed(2)}</p>
                            </div>
                        </div>

                        <div className="p-8 pt-6">
                            <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Ordered Items</h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {order.items?.map(item => (
                                    <div key={item.id} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100 group transition-all hover:bg-white hover:border-teal-100">
                                        <div className="w-14 h-14 rounded-xl overflow-hidden shadow-sm">
                                            <img
                                                src={item.menu_item?.image ? (item.menu_item.image.startsWith('http') ? item.menu_item.image : `${BASE_URL}/storage/${item.menu_item.image}`) : 'https://via.placeholder.com/64'}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                alt={item.menu_item?.name}
                                            />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-gray-900">{item.menu_item?.name}</p>
                                            <p className="text-xs text-teal-600 font-black">{item.quantity} x Nrs. {Number(item.price).toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
