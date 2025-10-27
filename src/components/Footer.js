import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
    return (
        <motion.footer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-[#1f2937] border-t border-[#374151] mt-12"
        >
            <div className="container mx-auto px-4 py-6 text-sm text-[#9ca3af] flex justify-between items-center">
                <span>© {new Date().getFullYear()} E-Shop. Built with React & Tailwind.</span>
                <span className="text-[#c084fc] font-medium hover:scale-105 transition-transform cursor-pointer">
                    #StayCreative 💜
                </span>
            </div>
        </motion.footer>
    );
}
