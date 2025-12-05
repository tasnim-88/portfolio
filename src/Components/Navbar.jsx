// src/components/Navbar.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

export default function Navbar({ isDark, setIsDark }) {
    const [isOpen, setIsOpen] = useState(false);
    const navItems = ["Services", "About", "Skills", "Projects", "Testimonials", "Contact"];

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg">
                <div className="container mx-auto px-6 py-5 flex justify-between items-center max-w-7xl">
                    <motion.h1
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-2xl font-bold text-primary"
                    >
                        Mahmud
                    </motion.h1>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-gray-700 dark:text-gray-200 hover:text-primary transition font-medium"
                            >
                                {item}
                            </a>
                        ))}
                        <button
                            onClick={() => setIsDark(!isDark)}
                            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"
                        >
                            {isDark ? <Brightness7Icon className="text-yellow-400" /> : <Brightness4Icon />}
                        </button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-gray-700 dark:text-gray-200"
                    >
                        {isOpen ? <CloseIcon fontSize="large" /> : <MenuIcon fontSize="large" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed top-0 right-0 w-80 h-full bg-white dark:bg-gray-900 shadow-2xl z-40 pt-24 px-8"
                >
                    <div className="flex flex-col items-center space-y-8 text-2xl">
                        {navItems.map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={() => setIsOpen(false)}
                                className="hover:text-primary transition"
                            >
                                {item}
                            </a>
                        ))}
                        <button
                            onClick={() => setIsDark(!isDark)}
                            className="p-4 rounded-full bg-gray-200 dark:bg-gray-700"
                        >
                            {isDark ? <Brightness7Icon className="text-yellow-400 text-3xl" /> : <Brightness4Icon className="text-3xl" />}
                        </button>
                    </div>
                </motion.div>
            )}
        </>
    );
}