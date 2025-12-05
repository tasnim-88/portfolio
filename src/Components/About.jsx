// src/components/About.jsx
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Users, Code, Award } from "lucide-react";

export default function About() {
    const stats = [
        { number: "+200", label: "Happy Clients", icon: Users },
        { number: "+300", label: "Projects Done", icon: Code },
        { number: "7+", label: "Years Experience", icon: Award },
    ];

    const experiences = [
        { role: "Software Engineer", company: "Top Tech Firm", period: "Mar 2023 – Present" },
        { role: "Frontend Developer", company: "Creative Agency", period: "Mar 2022 – Feb 2023" },
    ];

    return (
        <section id="about" className="py-30 px-6 bg-gray-50 dark:bg-gray-900/30">
            <div className="container mx-auto max-w-7xl">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-center mb-20 text-gray-800 dark:text-white"
                >
                    About Me
                </motion.h2>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Left Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">
                            Education & Stats
                        </h3>

                        {/* Education Card */}
                        <motion.div
                            whileHover={{ x: 10 }}
                            className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl mb-10 flex items-center gap-6"
                        >
                            <div className="p-4 bg-primary/10 rounded-2xl">
                                <GraduationCap className="w-12 h-12 text-primary" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold">B.Sc. Computer Science</h4>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Bangladesh University of Business & Technology • 2022 - Present
                                </p>
                            </div>
                        </motion.div>

                        {/* Stats */}
                        {/* <div className="grid grid-cols-3 gap-6">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2 }}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    className="bg-gradient-to-br from-primary/20 to-orange-500/20 dark:from-primary/30 p-8 rounded-3xl text-center shadow-lg"
                                >
                  
                                    <stat.icon className="w-10 h-10 mx-auto mb-3 text-primary" />
                                    <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div> */}
                    </motion.div>

                    {/* Right Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">
                            More About Me
                        </h3>

                        <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-10">
                            I'm a passionate full-stack developer who loves clean code, beautiful design, and performance. I specialize in React ecosystems.
                        </p>

                        {/* <h4 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                            Experience
                        </h4>

                        <div className="space-y-6">
                            {experiences.map((job, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2 }}
                                    whileHover={{ x: 10 }}
                                    className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl flex items-center gap-6"
                                >
                                    <div className="p-4 bg-primary/10 rounded-2xl">
                                        <Briefcase className="w-10 h-10 text-primary" />
                                    </div>
                                    <div>
                                        <h5 className="text-xl font-bold">{job.role}</h5>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            {job.company} • {job.period}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div> */}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}