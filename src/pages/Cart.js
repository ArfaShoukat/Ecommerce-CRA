import React from "react";
import { useCart, useDispatchCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Cart() {
    const cart = useCart() || [];
    const dispatch = useDispatchCart();
    const navigate = useNavigate();

    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

    function setQty(id, qty) {
        if (qty > 0) {
            dispatch({ type: "SET_QTY", payload: { id, qty } });
        }
    }

    if (cart.length === 0)
        return (
            <div className="py-12 text-center bg-[#111827] text-[#f3f4f6] min-h-screen flex flex-col items-center justify-center px-4">
                <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                    Your cart is empty 🛒
                </h3>
                <Link
                    to="/"
                    className="mt-4 inline-block px-5 py-2 text-sm sm:text-base rounded-lg bg-[#c084fc] text-[#111827] hover:bg-[#a855f7] transition-all"
                >
                    Continue Shopping
                </Link>
            </div>
        );

    return (
        <div className="py-8 bg-[#111827] text-[#f3f4f6] min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#c084fc] mb-6 text-center sm:text-left">
                    Your Cart
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* 🛍️ Cart Items Section */}
                    <div className="lg:col-span-2 space-y-4">
                        {cart.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[#1f2937] p-4 rounded-xl border border-[#374151] shadow-md"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full sm:w-24 sm:h-24 h-48 object-cover rounded-lg"
                                />

                                <div className="flex-1 text-center sm:text-left">
                                    <h4 className="font-semibold text-base sm:text-lg">{item.title}</h4>
                                    <div className="text-sm text-[#9ca3af] mt-1">${item.price}</div>

                                    <div className="mt-3 flex justify-center sm:justify-start items-center gap-3 flex-wrap">
                                        <button
                                            onClick={() => setQty(item.id, item.qty - 1)}
                                            className="px-2 py-1 sm:px-3 sm:py-1 border border-[#374151] rounded hover:bg-[#374151] transition-all"
                                        >
                                            -
                                        </button>
                                        <div className="px-3 text-sm sm:text-base">{item.qty}</div>
                                        <button
                                            onClick={() => setQty(item.id, item.qty + 1)}
                                            className="px-2 py-1 sm:px-3 sm:py-1 border border-[#374151] rounded hover:bg-[#374151] transition-all"
                                        >
                                            +
                                        </button>
                                        <button
                                            onClick={() =>
                                                dispatch({ type: "REMOVE_ITEM", payload: item.id })
                                            }
                                            className="text-sm text-red-400 hover:text-red-300 mt-2 sm:mt-0"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* 💳 Summary Section */}
                    <aside className="bg-[#1f2937] p-6 rounded-xl border border-[#374151] shadow-md">
                        <h3 className="font-semibold text-lg mb-4 text-center sm:text-left">
                            Summary
                        </h3>
                        <div className="flex justify-between mb-4 text-sm sm:text-base">
                            <span>Subtotal</span>
                            <span className="font-bold">${subtotal.toFixed(2)}</span>
                        </div>

                        <button
                            onClick={() => navigate("/checkout")}
                            className="w-full py-3 mt-2 rounded-lg bg-[#c084fc] text-[#111827] hover:bg-[#a855f7] font-semibold transition-all text-sm sm:text-base"
                        >
                            Proceed to Checkout
                        </button>
                    </aside>
                </div>
            </div>
        </div>
    );
}
