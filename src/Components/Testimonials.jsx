// src/components/Testimonials.jsx
import { motion } from "framer-motion";

export default function Testimonials() {
    const testimonials = [
        { name: "Sarah Chen", role: "CEO, TechStart", text: "Steven delivered beyond expectations. Professional, fast, and pixel-perfect work!" },
        { name: "Michael Torres", role: "Product Manager", text: "Best developer I've worked with. Attention to detail is unmatched." },
        { name: "Emma Wilson", role: "Startup Founder", text: "Turned my vision into reality. Highly recommend for any React project!" },
    ];

    return (
        <section id="testimonials" className="py-20 px-6 bg-gray-50 dark:bg-gray-900/30">
            <div className="container mx-auto max-w-7xl">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 fade-up">What Clients Say</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -8 }}
                            className="card bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl"
                        >
                            <div className="flex items-center mb-6">
                                <div className="w-16 h-16 bg-gray-300 dark:bg-gray-700 rounded-full mr-4"></div>
                                <div>
                                    <h4 className="font-bold text-lg">{t.name}</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{t.role}</p>
                                </div>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed">"{t.text}"</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}