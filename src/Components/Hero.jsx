// src/components/Hero.jsx
import { motion, useTransform } from "framer-motion";
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { FiDownload } from "react-icons/fi";

export default function Hero({ scrollYProgress }) {
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="fade-up"
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        Hi, I'm <span className="text-primary">Mahmud</span></h1>
                    <p className="text-xl mb-8 text-gray-600 dark:text-gray-400 max-w-lg">
                        Full-Stack Developer crafting pixel-perfect, high-performance web experiences with React, Tailwind, and modern tools.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            href="#contact"
                            className="bg-primary text-gray-900 font-bold px-8 py-4 rounded-xl text-center shadow-xl hover:shadow-2xl transition"
                        >
                            Hire Me
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            href="/Tasnim Mahmud.pdf"
                            download="Mahmud_Resume.pdf"
                            className="border-2 border-primary text-primary font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/10 transition"
                        >
                            Download Resume <FiDownload size={20}/>
                        </motion.a>
                    </div>
                </motion.div>

                <motion.div style={{ scale }} className="relative flex justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700 rounded-full blur-3xl opacity-40 animate-pulse"></div>
                    <motion.img
                        initial={{ opacity: 0, rotate: -12 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        transition={{ duration: 1.2 }}
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBV_-Pg-on2kyQx6S9wctz72Tdvibh5e9SFKYnBx6jnAFGee3AgUwmmkqmTfp9XMfs6uq0jeNsDLXb_uyelDP5JcjrRUy11iqtm_pnTy79BRjRSIAixhMZqWezuxNzImmr0xgGg_vQZjo3dVJ7jQwZNZmgleiVlPQ2DlCj2tjx9So-wLAdg6ZvJduu_yxTo7OArXe_2Pzt72z2cfkfOOCtOzJ4IxhUGb3HimBs5fIlJ-ggJBhgwnKL0onhWKePzFB8UH0KC6YASGNOb"
                        alt="Steven"
                        className="relative rounded-full shadow-2xl w-80 h-80 md:w-96 md:h-96 object-cover border-8 border-white dark:border-gray-800 hover:rotate-6 transition duration-500"
                    />
                </motion.div>
            </div>
        </section>
    );
}