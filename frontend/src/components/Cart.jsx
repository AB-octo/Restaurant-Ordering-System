import React, { useState } from 'react';
import { Minus, Plus, X, Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL, BASE_URL } from '../constants';

const Cart = ({ user }) => {
    const { cartItems, updateQuantity, clearCart, totals } = useCart();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleOrder = async () => {
        if (cartItems.length === 0) return;

        setIsSubmitting(true);
        try {
            const payload = {
                items: cartItems.map(item => ({
                    menu_item_id: item.id,
                    quantity: item.quantity,
                    price: item.price
                })),
                total_amount: totals.total
            };

            await axios.post(`${API_BASE_URL}/orders`, payload);

            clearCart();
            alert("Order placed successfully!");
            navigate('/orders');
        } catch (error) {
            console.error("Order failed", error);
            alert("Failed to place order. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-96 h-screen bg-white border-l border-gray-200 flex flex-col p-6 shadow-2xl relative z-10">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black italic text-gray-900 uppercase">Cart Details</h2>
                <button className="text-gray-400 hover:text-teal-600 transition-colors">
                    <span className="text-xl">👁️</span>
                </button>
            </div>

            <div className="flex bg-gray-100 p-1.5 rounded-2xl mb-6">
                {['Dine in', 'Takeaway', 'Delivery'].map((type, i) => (
                    <button
                        key={type}
                        className={`flex-1 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all ${i === 0 ? 'bg-white shadow-sm text-teal-600' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        {type}
                    </button>
                ))}
            </div>

            <div className="space-y-4 mb-6">
                <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2 px-1">Customer name</label>
                    <input
                        type="text"
                        placeholder="Enter name"
                        defaultValue={user?.name}
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium"
                    />
                </div>
                <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2 px-1">Table location</label>
                    <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-bold">
                        <option>Select table</option>
                        <option>Table T-01</option>
                        <option>Table T-02</option>
                        <option>Table T-03</option>
                    </select>
                </div>
            </div>

            <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-gray-900 text-sm uppercase tracking-wide">Order items</h3>
                <button
                    onClick={clearCart}
                    className="text-[10px] text-red-500 font-black uppercase tracking-widest hover:text-red-600 transition-colors"
                >
                    Clear all items
                </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2 -mr-2 custom-scrollbar">
                {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-300 gap-4 opacity-50">
                        <ShoppingCart size={48} />
                        <p className="font-bold text-sm">Your cart is empty</p>
                    </div>
                ) : cartItems.map(item => (
                    <div key={item.id} className="flex gap-4 group">
                        <div className="relative overflow-hidden rounded-2xl">
                            <img
                                src={item.image ? (item.image.startsWith('http') ? item.image : `${BASE_URL}/storage/${item.image}`) : 'https://via.placeholder.com/64'}
                                className="w-16 h-16 object-cover transform scale-100 group-hover:scale-110 transition-transform duration-300"
                            />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm text-gray-900 group-hover:text-teal-600 transition-colors">{item.name}</h4>
                            <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">Standard serving</p>
                            <div className="flex items-center justify-between">
                                <p className="text-teal-600 font-black text-sm">Nrs. {item.price}</p>
                                <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 overflow-hidden">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="p-1.5 text-gray-400 hover:bg-white hover:text-red-500 transition-all"
                                    ><Minus size={14} /></button>
                                    <span className="text-xs font-black w-7 text-center text-gray-700">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="p-1.5 text-gray-400 hover:bg-white hover:text-teal-500 transition-all"
                                    ><Plus size={14} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="border-t border-dashed border-gray-200 pt-6 space-y-3 mb-6">
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <span>Sub total</span>
                    <span className="font-black text-gray-900 text-sm">Nrs. {totals.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <span>Discount (5%)</span>
                    <span className="text-red-500">-Nrs. {totals.discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 pb-4">
                    <span>Tax (2.6%)</span>
                    <span className="text-red-500">-Nrs. {totals.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2">
                    <span className="font-black text-gray-900 text-base uppercase tracking-tight">Total amount</span>
                    <span className="text-teal-600 italic font-black text-2xl tracking-tighter">Nrs. {totals.total.toFixed(2)}</span>
                </div>
            </div>

            <div className="flex gap-2 mb-4">
                <input
                    type="text"
                    placeholder="Enter promo code"
                    className="flex-1 bg-gray-100 border-none rounded-2xl px-5 py-3 text-xs font-bold focus:ring-2 focus:ring-teal-500/20 transition-all"
                />
                <button className="bg-white border border-gray-200 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm">Apply</button>
            </div>

            <button
                onClick={handleOrder}
                disabled={cartItems.length === 0 || isSubmitting}
                className={`w-full font-black py-5 rounded-2xl transform active:scale-[0.98] transition-all shadow-xl shadow-teal-900/10 uppercase tracking-widest text-sm
                    ${cartItems.length > 0 && !isSubmitting ? 'bg-teal-900 text-white hover:bg-teal-950' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}
            >
                {isSubmitting ? 'Processing...' : 'Order Now'}
            </button>
        </div>
    );
};

export default Cart;
