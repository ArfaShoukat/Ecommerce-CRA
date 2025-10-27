import React, { useState } from "react";
import PRODUCTS from "../data/products";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";

export default function Home() {
    const [query, setQuery] = useState("");
    const filtered = PRODUCTS.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="py-8 bg-[#111827] text-[#f3f4f6] min-h-screen mx-auto px-6 sm:px-12 py-10 mt-10 mb-16" >

            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-[#1f2937] rounded-2xl p-8 mb-8 shadow-xl border border-[#374151]"
            >
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl lg:text-5xl font-extrabold text-[#c084fc]">
                            Shop the Latest Gadgets
                        </h1>
                        <p className="mt-3 text-[#9ca3af]">
                            High-quality tech with smooth shopping experience.
                        </p>
                        <div className="mt-5">
                            <a
                                href="#products"
                                className="inline-block px-6 py-3 rounded-lg bg-[#c084fc] text-[#111827] font-semibold hover:bg-[#a855f7] transition-all"
                            >
                                Browse Products
                            </a>
                        </div>
                    </div>
                    <motion.img
                        src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
                        alt="hero"
                        className="w-full lg:w-1/2 rounded-xl shadow-lg"
                        whileHover={{ scale: 1.02 }}
                    />
                </div>
            </motion.div>

            {/* Products + Search */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex items-center justify-between mb-6">
                    <h2 id="products" className="text-3xl font-bold text-[#c084fc]">
                        Products
                    </h2>
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search products..."
                        className="border border-[#374151] bg-[#1f2937] text-[#f3f4f6] p-2 rounded-lg focus:ring-2 focus:ring-[#c084fc] outline-none"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filtered.map((p) => (
                        <ProductCard key={p.id} product={p} darkMode />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
