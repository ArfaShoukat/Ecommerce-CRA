import React from "react";
import { motion } from "framer-motion";
import { useDispatchCart } from "../context/CartContext";
import Swal from "sweetalert2";

export default function ProductCard({ product }) {
    const dispatch = useDispatchCart();

    function add() {
        dispatch({ type: "ADD_ITEM", payload: product });

        Swal.fire({
            title: "Added to Cart 🛒",
            text: `${product.title} has been added successfully!`,
            icon: "success",
            confirmButtonColor: "#c084fc",
            timer: 1800,
            showConfirmButton: false,
        });
    }

    return (
        <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="bg-[#1f2937] border border-[#374151] rounded-xl shadow-lg p-4 text-[#f3f4f6]"
        >
            <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-cover rounded-lg mb-3"
            />
            <h4 className="font-semibold text-lg">{product.title}</h4>
            <p className="text-sm text-[#9ca3af] mt-1">{product.desc}</p>

            <div className="mt-3 flex items-center justify-between">
                <div className="font-bold text-[#c084fc]">${product.price.toFixed(2)}</div>
                <button
                    onClick={add}
                    className="px-3 py-1.5 rounded-lg bg-[#c084fc] hover:bg-[#a855f7] text-white transition-colors"
                >
                    Add to Cart
                </button>
            </div>
        </motion.div>
    );
}
