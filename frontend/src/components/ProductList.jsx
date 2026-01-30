import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL, BASE_URL } from '../constants';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="relative h-48 group">
                <img
                    src={product.image ? (product.image.startsWith('http') ? product.image : `${BASE_URL}/storage/${product.image}`) : 'https://via.placeholder.com/400'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                <p className="text-teal-600 font-bold mb-2">Nrs. {product.price} / serving</p>
                <div className="text-xs text-gray-400 bg-gray-50 inline-block px-2 py-1 rounded mb-4">
                    {product.category?.name || 'Seafood'}
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => addToCart(product)}
                        className="flex-1 bg-teal-600 text-white font-bold py-3 rounded-xl hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/20 active:scale-95 transform"
                    >
                        Add to cart
                    </button>
                </div>
            </div>
        </div>
    );
};

const ProductList = ({ activeCategory, onCategoryChange }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const categories = ['All', 'Appetizers', 'Seafood platters', 'Fish', 'Shrimp', 'Crab', 'Squid', 'Rice', 'Drinks', 'Dessert'];

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`${API_BASE_URL}/menu-items`);
                const data = response.data;
                console.log("Raw API Data:", data);
                if (Array.isArray(data)) {
                    setProducts(data);
                } else if (data && Array.isArray(data.data)) {
                    setProducts(data.data);
                }

                // Set default category if none active
                if (!activeCategory) onCategoryChange('All');
            } catch (error) {
                console.error("Error fetching products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const filteredProducts = Array.isArray(products)
        ? (!activeCategory || activeCategory === 'All'
            ? products
            : products.filter(p => p.category && String(p.category.name).toLowerCase() === activeCategory.toLowerCase()))
        : [];

    return (
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Product Lists</h2>
                <div className="flex gap-4">
                    <button className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-medium">Input manually</button>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search for food"
                            className="bg-white border border-gray-200 pl-10 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                        <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => onCategoryChange(cat)}
                        className={`px-6 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-teal-600 text-white' : 'bg-white text-gray-500 border border-gray-200 hover:border-teal-500'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64 col-span-3">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
                </div>
            ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} onAddToCart={() => { }} />
                    ))}
                </div>
            ) : (
                <div className="flex justify-center items-center h-64 col-span-3 text-gray-400">
                    No products found in this category.
                </div>
            )}
        </div>
    );
};

export default ProductList;
