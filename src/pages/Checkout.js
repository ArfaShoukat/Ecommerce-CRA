import React, { useState } from "react";
import { useCart, useDispatchCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Checkout() {
    const cart = useCart() || [];
    const dispatch = useDispatchCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

    function placeOrder(e) {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setDone(true);
            dispatch({ type: "CLEAR_CART" });
            setTimeout(() => navigate("/"), 1800);
        }, 1400);
    }

    // ✅ Order confirmation view
    if (done)
        return (
            <div className="py-12 text-center bg-[#111827] text-[#f3f4f6] min-h-screen flex items-center justify-center px-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-full max-w-md bg-[#1f2937] p-8 sm:p-10 rounded-xl border border-[#374151] shadow-lg"
                >
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#c084fc]">
                        🎉 Order Confirmed!
                    </h3>
                    <p className="mt-3 text-[#9ca3af] text-sm sm:text-base">
                        Thank you for your purchase. Redirecting to home...
                    </p>
                </motion.div>
            </div>
        );


    return (
        <div className="py-10 bg-[#111827] text-[#f3f4f6] min-h-screen">
            <div className="container mx-auto px-4 sm:px-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#c084fc] mb-8 text-center sm:text-left">
                    Checkout
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <form
                        onSubmit={placeOrder}
                        className="lg:col-span-2 bg-[#1f2937] p-5 sm:p-8 rounded-xl border border-[#374151] shadow-lg space-y-8"
                    >
                        <div>
                            <h3 className="font-semibold text-lg text-[#c084fc] mb-3">
                                Shipping Details
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input
                                    required
                                    placeholder="Full Name"
                                    className="bg-[#111827] border border-[#374151] p-3 rounded text-[#f3f4f6] text-sm sm:text-base focus:outline-none focus:border-[#c084fc]"
                                />
                                <input
                                    required
                                    type="email"
                                    placeholder="Email"
                                    className="bg-[#111827] border border-[#374151] p-3 rounded text-[#f3f4f6] text-sm sm:text-base focus:outline-none focus:border-[#c084fc]"
                                />
                                <input
                                    required
                                    placeholder="Address"
                                    className="bg-[#111827] border border-[#374151] p-3 rounded text-[#f3f4f6] col-span-1 sm:col-span-2 text-sm sm:text-base focus:outline-none focus:border-[#c084fc]"
                                />
                                <input
                                    required
                                    placeholder="City"
                                    className="bg-[#111827] border border-[#374151] p-3 rounded text-[#f3f4f6] text-sm sm:text-base focus:outline-none focus:border-[#c084fc]"
                                />
                                <input
                                    required
                                    placeholder="Postal Code"
                                    className="bg-[#111827] border border-[#374151] p-3 rounded text-[#f3f4f6] text-sm sm:text-base focus:outline-none focus:border-[#c084fc]"
                                />
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold text-lg text-[#c084fc] mb-3">
                                Payment Details
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input
                                    required
                                    placeholder="Card Number"
                                    className="bg-[#111827] border border-[#374151] p-3 rounded text-[#f3f4f6] text-sm sm:text-base focus:outline-none focus:border-[#c084fc]"
                                />
                                <input
                                    required
                                    placeholder="MM/YY"
                                    className="bg-[#111827] border border-[#374151] p-3 rounded text-[#f3f4f6] text-sm sm:text-base focus:outline-none focus:border-[#c084fc]"
                                />
                                <input
                                    required
                                    placeholder="CVC"
                                    className="bg-[#111827] border border-[#374151] p-3 rounded text-[#f3f4f6] text-sm sm:text-base focus:outline-none focus:border-[#c084fc]"
                                />
                            </div>
                        </div>

                        <button
                            disabled={loading}
                            type="submit"
                            className="w-full mt-4 px-6 py-3 rounded-lg bg-[#c084fc] text-[#111827] font-semibold text-base sm:text-lg hover:bg-[#a855f7] transition-all disabled:opacity-70"
                        >
                            {loading ? "Placing order..." : `Pay $${subtotal.toFixed(2)}`}
                        </button>
                    </form>

                    <aside className="bg-[#1f2937] p-5 sm:p-8 rounded-xl border border-[#374151] shadow-lg h-fit">
                        <h3 className="font-semibold text-lg text-[#c084fc] mb-4">
                            Order Summary
                        </h3>
                        <div className="space-y-3 text-[#9ca3af] text-sm sm:text-base">
                            {cart.map((i) => (
                                <div
                                    key={i.id}
                                    className="flex justify-between items-center gap-2 flex-wrap"
                                >
                                    <div>
                                        {i.title} <span className="text-xs">x{i.qty}</span>
                                    </div>
                                    <div>${(i.price * i.qty).toFixed(2)}</div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 border-t border-[#374151] pt-4 flex justify-between font-bold text-[#f3f4f6] text-sm sm:text-base">
                            <span>Total</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
