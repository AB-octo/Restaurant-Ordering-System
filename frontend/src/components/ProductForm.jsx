import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL, BASE_URL } from '../constants';
import { X, Upload, Edit, Image as ImageIcon } from 'lucide-react';

const ProductForm = ({ product, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category_id: '',
        image: null,
        is_available: true
    });
    const [preview, setPreview] = useState('');
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories();
        if (product) {
            setFormData({
                name: product.name,
                price: product.price,
                category_id: product.category_id,
                image: null, // We handle the file separately
                is_available: product.is_available
            });
            if (product.image) {
                // If the product has an image, show it
                setPreview(product.image.startsWith('http') ? product.image : `${BASE_URL}/storage/${product.image}`);
            }
        }
    }, [product]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, image: file });
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/categories`);
            setCategories(response.data);
        } catch (error) {
            console.error("Error fetching categories", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);
        data.append('category_id', formData.category_id);
        data.append('is_available', formData.is_available ? 1 : 0);

        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            if (product) {
                // Laravel handles multipart/form-data on PUT poorly, use POST with _method
                data.append('_method', 'PUT');
                await axios.post(`${API_BASE_URL}/menu-items/${product.id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await axios.post(`${API_BASE_URL}/menu-items`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            onSave();
        } catch (error) {
            alert("Error saving product: " + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 className="text-xl font-black text-gray-900">{product ? 'Edit Product' : 'Add New Product'}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors border border-transparent hover:border-gray-100 shadow-sm"><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-5">
                    <div className="flex justify-center mb-6">
                        <div className="relative group">
                            <div className="w-32 h-32 bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-teal-500">
                                {preview ? (
                                    <img src={preview} className="w-full h-full object-cover" alt="Preview" />
                                ) : (
                                    <>
                                        <Upload className="text-gray-300 mb-2" size={32} />
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2 text-center">Upload Photo</span>
                                    </>
                                )}
                            </div>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            {preview && (
                                <div className="absolute -top-2 -right-2 bg-teal-600 text-white p-1.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Edit size={12} />
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2 px-1">Product Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium transition-all"
                            placeholder="e.g. Grilled Lobster"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2 px-1">Category</label>
                            <select
                                required
                                value={formData.category_id}
                                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 font-bold transition-all"
                            >
                                <option value="">Select...</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2 px-1">Price (Nrs)</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 font-bold text-teal-600 transition-all"
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                        <input
                            type="checkbox"
                            id="is_available"
                            checked={formData.is_available}
                            onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
                            className="w-5 h-5 rounded-lg border-gray-300 text-teal-600 focus:ring-teal-500"
                        />
                        <label htmlFor="is_available" className="text-sm font-bold text-gray-700">Product is available for order</label>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 bg-white border border-gray-200 text-gray-600 font-bold py-4 rounded-2xl hover:bg-gray-50 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 bg-teal-900 text-white font-bold py-4 rounded-2xl hover:bg-teal-950 shadow-lg shadow-teal-900/20 transform hover:scale-[1.02] transition-all"
                        >
                            {product ? 'Update Details' : 'Save Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;
