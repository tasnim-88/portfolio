// src/components/Contact.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import SendIcon from '@mui/icons-material/Send';

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
    const [status, setStatus] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus("success");
        setTimeout(() => setStatus(""), 5000);
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <section id="contact" className="py-20 px-6">
            <div className="container mx-auto max-w-7xl">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 fade-up">Let's Connect</h2>
                <div className="grid lg:grid-cols-2 gap-16">
                    <div className="fade-up">
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
                            I'm currently open for new opportunities. Whether you have a project or just want to say hi, feel free to reach out!
                        </p>
                        <div className="space-y-6">
                            {[
                                { icon: "email", text: "steven@example.com", href: "mailto:steven@example.com" },
                                { icon: "phone", text: "+1 (234) 567-890", href: "tel:+1234567890" },
                                { icon: "link", text: "linkedin.com/in/steven", href: "https://linkedin.com/in/steven" },
                            ].map((item) => (
                                <a key={item.icon} href={item.href} className="flex items-center gap-5 text-gray-700 dark:text-gray-300 hover:text-primary transition">
                                    <span className="material-icons text-primary text-3xl">{item.icon}</span>
                                    <span className="text-lg">{item.text}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 fade-up">
                        <div className="grid sm:grid-cols-2 gap-6">
                            <input
                                type="text"
                                placeholder="Your Name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="px-6 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary outline-none transition"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="px-6 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary outline-none transition"
                            />
                        </div>
                        <input
                            type="text"
                            placeholder="Subject"
                            required
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="w-full px-6 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary outline-none transition"
                        />
                        <textarea
                            placeholder="Your Message"
                            rows="6"
                            required
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-6 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary outline-none resize-none transition"
                        ></textarea>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            className="bg-primary text-gray-900 font-bold px-10 py-4 rounded-xl flex items-center gap-3 shadow-xl hover:shadow-2xl transition"
                        >
                            Send Message <SendIcon />
                        </motion.button>
                        {status === "success" && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-green-600 font-medium text-lg"
                            >
                                Thank you! Your message has been sent.
                            </motion.p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}