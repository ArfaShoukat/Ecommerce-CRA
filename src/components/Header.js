import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Header() {
  const location = useLocation();

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-[#111827] border-b border-[#374151] text-[#f3f4f6] p-4 flex justify-between items-center shadow-lg"
    >
      <h1 className="font-extrabold text-xl text-[#c084fc] tracking-wide">
        E-Shop
      </h1>

      <nav className="space-x-6 text-sm font-medium">
        {[
          { path: "/", label: "Home" },
          { path: "/cart", label: "Cart" },
          { path: "/checkout", label: "Checkout" },
        ].map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`hover:text-[#c084fc] transition ${
              location.pathname === link.path
                ? "text-[#c084fc] font-semibold"
                : "text-[#f3f4f6]"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </motion.header>
  );
}
