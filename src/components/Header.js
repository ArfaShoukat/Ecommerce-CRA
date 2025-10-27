import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext"; // ✅ import your custom cart hook

export default function Header() {
    const location = useLocation();
    const cart = useCart(); // ✅ get cart data

    // Calculate total quantity of all cart items
    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

    return (
        <motion.header
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-[#111827] border-b border-[#374151] text-[#f3f4f6] p-4 flex justify-between items-center shadow-lg"
        >
            {/* 🛍️ Logo */}
            <h1 className="font-extrabold text-xl text-[#c084fc] tracking-wide">
                E-Shop
            </h1>

            {/* 🌐 Navigation */}
            <nav className="flex items-center space-x-6 text-sm font-medium">
                <Link
                    to="/"
                    className={`hover:text-[#c084fc] transition ${
                        location.pathname === "/" ? "text-[#c084fc] font-semibold" : "text-[#f3f4f6]"
                    }`}
                >
                    Home
                </Link>

                {/* 🛒 Cart with Badge */}
                <Link
                    to="/cart"
                    className={`relative flex items-center gap-1 hover:text-[#c084fc] transition ${
                        location.pathname === "/cart" ? "text-[#c084fc] font-semibold" : "text-[#f3f4f6]"
                    }`}
                >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Cart</span>

                    {/* 🔢 Notification badge */}
                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-3 bg-[#c084fc] text-[#111827] text-xs font-bold rounded-full px-1.5 py-0.5">
                            {cartCount}
                        </span>
                    )}
                </Link>

                <Link
                    to="/checkout"
                    className={`hover:text-[#c084fc] transition ${
                        location.pathname === "/checkout"
                            ? "text-[#c084fc] font-semibold"
                            : "text-[#f3f4f6]"
                    }`}
                >
                    Checkout
                </Link>
            </nav>
        </motion.header>
    );
}
