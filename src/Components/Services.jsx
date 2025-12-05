// src/components/Services.jsx
import { motion } from "framer-motion";
import {
    Code2,
    FileText,
    Smartphone,
    Mail,
    Palette,
    Globe,
} from "lucide-react";

export default function Services() {
    const services = [
        { icon: Code2, title: "Web Development", desc: "React, Next.js, Vite, Tailwind" },
        // { icon: FileText, title: "Technical Writing", desc: "Clear docs & developer guides" },
        // { icon: Smartphone, title: "Mobile Development", desc: "React Native & Flutter apps" },
        // { icon: Mail, title: "Email Development", desc: "Responsive HTML emails" },
        { icon: Globe, title: "Web Design", desc: "Beautiful, user-centered designs" },
        { icon: Palette, title: "Graphic Design", desc: "Logos, branding, UI kits" },
    ];

    return (
        <section id="services" className="py-32 px-6 bg-gray-50 dark:bg-gray-900/30">
            <div className="container mx-auto max-w-7xl">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 fade-up">
                    My Services
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}

                            className="card relative bg-white dark:bg-gray-800 p-10 rounded-3xl text-center overflow-hidden cursor-pointer"

                            // SUPER FAST & SNAPPY HOVER
                            whileHover={{
                                y: -16,
                                transition: { duration: 0.25, ease: "easeOut" }
                            }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {/* Background glow on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                            {/* Icon with instant bounce */}
                            <motion.div
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                                <service.icon
                                    className="w-20 h-20 mx-auto mb-6 text-primary"
                                    strokeWidth={1.8}
                                />
                            </motion.div>

                            <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}