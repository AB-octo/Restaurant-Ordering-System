import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL, BASE_URL } from '../constants';
import { Plus, Edit, Trash2, CheckCircle, Clock, ChefHat } from 'lucide-react';
import ProductForm from './ProductForm';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('menu');
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        if (activeTab === 'menu') fetchProducts();
        if (activeTab === 'orders') fetchOrders();
    }, [activeTab]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_BASE_URL}/menu-items`);
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching products", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_BASE_URL}/orders`);
            setOrders(response.data);
        } catch (error) {
            console.error("Error fetching orders", error);
        } finally {
            setLoading(false);
        }
    };

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            await axios.patch(`${API_BASE_URL}/orders/${orderId}/status`, { status: newStatus });
            fetchOrders();
        } catch (error) {
            alert("Failed to update status");
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm("Delete this product?")) {
            try {
                await axios.delete(`${API_BASE_URL}/menu-items/${id}`);
                fetchProducts();
            } catch (error) {
                alert("Failed to delete product");
            }
        }
    };

    return (
        <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 px-8 py-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-black text-gray-900">Admin Dashboard</h2>
                    <div className="flex gap-2 bg-gray-100 p-1 rounded-2xl">
                        <button
                            onClick={() => setActiveTab('menu')}
                            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'menu' ? 'bg-white shadow-sm text-teal-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Menu Management
                        </button>
                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'orders' ? 'bg-white shadow-sm text-teal-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Orders Monitor
                        </button>
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="flex-1 overflow-y-auto p-8">
                {activeTab === 'menu' ? (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-900">All Products</h3>
                            <button
                                onClick={() => { setSelectedProduct(null); setShowForm(true); }}
                                className="bg-teal-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-teal-700 transition-colors"
                            >
                                <Plus size={18} /> Add Product
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-widest font-black">
                                    <tr>
                                        <th className="px-6 py-4">Product</th>
                                        <th className="px-6 py-4">Category</th>
                                        <th className="px-6 py-4">Price</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {products.map(product => (
                                        <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={product.image ? (product.image.startsWith('http') ? product.image : `${BASE_URL}/storage/${product.image}`) : 'https://via.placeholder.com/40'}
                                                        className="w-10 h-10 rounded-xl object-cover"
                                                    />
                                                    <span className="font-bold text-sm text-gray-900">{product.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-lg uppercase">{product.category?.name}</span>
                                            </td>
                                            <td className="px-6 py-4 font-bold text-sm text-teal-600">Nrs. {product.price}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase ${product.is_available ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                                    {product.is_available ? 'Available' : 'Sold Out'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => { setSelectedProduct(product); setShowForm(true); }}
                                                        className="p-2 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all"
                                                    ><Edit size={16} /></button>
                                                    <button
                                                        onClick={() => deleteProduct(product.id)}
                                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                    ><Trash2 size={16} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {orders.map(order => (
                            <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${order.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                                        order.status === 'Preparing' ? 'bg-blue-100 text-blue-600' :
                                            'bg-green-100 text-green-600'
                                        }`}>
                                        {order.status === 'Pending' ? <Clock size={24} /> : order.status === 'Preparing' ? <ChefHat size={24} /> : <CheckCircle size={24} />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h4 className="font-black text-lg text-gray-900">Order #{order.id}</h4>
                                            <span className="text-xs font-bold text-gray-400">• {new Date(order.created_at).toLocaleTimeString()}</span>
                                        </div>
                                        <p className="text-sm text-gray-500 font-medium">Customer: <span className="text-gray-900 font-bold">{order.user?.name}</span></p>
                                        <p className="text-xs text-gray-400 mt-2">
                                            {order.items?.map(item => `${item.quantity}x ${item.menu_item?.name}`).join(', ')}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8">
                                    <div className="text-right">
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Total Amount</p>
                                        <p className="text-xl font-black text-teal-600">Nrs. {order.total_amount}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-teal-500"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Preparing">Preparing</option>
                                            <option value="Done">Done</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {showForm && (
                <ProductForm
                    product={selectedProduct}
                    onClose={() => setShowForm(false)}
                    onSave={() => { setShowForm(false); fetchProducts(); }}
                />
            )}
        </div>
    );
};

export default AdminDashboard;
