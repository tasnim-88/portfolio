// src/components/About.jsx
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 px-6">
            <div className="container mx-auto max-w-7xl grid lg:grid-cols-2 gap-16">
                {/* Left - Education & Stats */}
                <div>
                    <h2 className="text-3xl font-bold mb-8 fade-up">My Education & Stats</h2>
                    <div className="space-y-6 mb-12">
                        <div className="flex items-center gap-5 bg-white dark:bg-gray-800 p-6 rounded-xl card shadow-lg">
                            <span className="material-icons text-5xl text-primary">school</span>
                            <div>
                                <p className="font-bold text-lg">B.Sc. Computer Science</p>
                                <p className="text-gray-600 dark:text-gray-400">University of Technology • 2018 - 2022</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                        {["+200", "+300", "7+"].map((num, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.1 }}
                                className="bg-primary/10 dark:bg-primary/20 p-6 rounded-2xl text-center"
                            >
                                <div className="text-4xl font-bold text-primary mb-2">{num}</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    {i === 0 && "Happy Clients"}
                                    {i === 1 && "Projects Done"}
                                    {i === 2 && "Years Experience"}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right - Bio & Experience */}
                <div>
                    <h2 className="text-3xl font-bold mb-8 fade-up">More About Me</h2>
                    <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
                        I'm a passionate full-stack developer who loves clean code, beautiful design, and performance. I specialize in React ecosystems and have delivered 300+ projects for clients worldwide.
                    </p>
                    <h3 className="text-2xl font-bold mb-6">Experience</h3>
                    {[
                        { role: "Software Engineer", company: "Top Tech Firm", period: "Mar 2023 – Present" },
                        { role: "Frontend Developer", company: "Creative Agency", period: "Mar 2022 – Feb 2023" },
                    ].map((job, i) => (
                        <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl mb-4 card shadow-lg">
                            <h4 className="font-bold text-lg">{job.role}</h4>
                            <p className="text-gray-600 dark:text-gray-400">{job.company} • {job.period}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}