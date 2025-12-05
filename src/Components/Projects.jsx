// src/components/Projects.jsx
import { motion } from "framer-motion";
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

export default function Projects() {
    const projects = [
        {
            image: '/TravelEase.png',
            title: "TravelEase",
            desc: "TravelEase is a seamless, secure platform that makes renting or sharing vehicles effortless for both travelers and owners.",
            tags: ["React", "Node.js", "MongoDB", "Firebase", "Tailwind CSS"],
            live: "https://smart-deals-d61e9.web.app/",
            github: "https://github.com/tasnim-88/Travel-Ease-Client.git",
        },
        {
            image: '/playora.png',
            title: "Playora",
            desc: "Playora is a local kids’ toy store web platform built to connect families with high-quality, locally crafted toys.",
            tags: ["React", "Node.js", "Firebase", "Tailwind CSS"],
            live: "https://playora-react-auth.web.app/",
            github: "https://github.com/tasnim-88/playora.git",
        },
    ];

    return (
        <section id="projects" className="py-32 px-6 bg-gray-50 dark:bg-gray-900/30">
            <div className="container mx-auto max-w-7xl">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 fade-up">
                    My Latest Projects
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -12 }}
                            transition={{
                                y: { duration: 0.6, delay: i * 0.15, ease: "easeOut" },
                                default: { duration: 0.3 }
                            }}
                            className="group relative bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-900">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-white text-gray-900 px-7 py-3.5 rounded-full font-bold flex items-center gap-2 hover:scale-110 transition shadow-xl"
                                    >
                                        Live Demo <OpenInNewIcon fontSize="small" />
                                    </a>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-gray-900 text-white border border-white/30 px-7 py-3.5 rounded-full font-bold flex items-center gap-2 hover:scale-110 transition shadow-xl"
                                    >
                                        <GitHubIcon fontSize="small" /> Code
                                    </a>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8">
                                <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                                    {project.desc}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-4 py-2 text-sm bg-primary/10 text-primary rounded-full font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}