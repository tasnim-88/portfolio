// src/components/Contact.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [status, setStatus] = useState(""); // "", "success"

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus("success");
        setTimeout(() => {
            setStatus("");
            setFormData({ name: "", email: "", subject: "", message: "" });
        }, 4000);
    };

    const contacts = [
        { icon: Mail, text: "mahmudtasnim7@gmail.com", href: "mahmudtasnim7@gmail.com" },
        { icon: FaGithub, text: "tasnim-88", href: "https://github.com/tasnim-88" },
        { icon: FaLinkedin, text: "linkedin.com/in/mahmud", href: "https://www.linkedin.com/in/mahmudtasnim/" },
    ];

    return (
        <section id="contact" className="py-32 px-6 bg-gray-50 dark:bg-gray-900/30">
            <div className="container mx-auto max-w-7xl">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-center mb-20 text-gray-800 dark:text-white"
                >
                    Let's Connect
                </motion.h2>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 leading-relaxed">
                            I'm currently open for new opportunities. Whether you have a project in mind or just want to say hi, feel free to reach out!
                        </p>

                        <div className="space-y-8">
                            {contacts.map((item, i) => (
                                <motion.a
                                    key={i}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-6 group"
                                    whileHover={{ x: 10 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <item.icon className="w-7 h-7 text-primary group-hover:text-white" />
                                    </div>
                                    <span className="text-lg font-medium text-gray-700 dark:text-gray-300 group-hover:text-primary transition">
                                        {item.text}
                                    </span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        onSubmit={handleSubmit}
                        className="space-y-7"
                    >
                        <div className="grid sm:grid-cols-2 gap-7">
                            <input
                                type="text"
                                placeholder="Your Name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="px-7 py-5 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="px-7 py-5 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all"
                            />
                        </div>

                        <input
                            type="text"
                            placeholder="Subject"
                            required
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="w-full px-7 py-5 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all"
                        />

                        <textarea
                            placeholder="Your Message"
                            rows={7}
                            required
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-7 py-5 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none resize-none transition-all"
                        />

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            className="w-full bg-primary text-gray-900 font-bold py-5 rounded-2xl flex items-center justify-center gap-3 shadow-2xl hover:shadow-primary/40 transition-all duration-300"
                        >
                            <Send className="w-6 h-6" />
                            Send Message
                        </motion.button>

                        {/* Success Message */}
                        {status === "success" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-3 text-green-600 bg-green-50 dark:bg-green-900/30 px-6 py-4 rounded-2xl border border-green-200 dark:border-green-800"
                            >
                                <CheckCircle className="w-6 h-6" />
                                <span className="font-semibold">Thank you! I'll get back to you soon</span>
                            </motion.div>
                        )}
                    </motion.form>
                </div>
            </div>
        </section>
    );
}