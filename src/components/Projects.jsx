import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'E-Commerce Dashboard',
            description: 'A comprehensive dashboard for managing online stores, including inventory tracking, sales analytics, and customer management interfaces built with React and Recharts.',
            tech: ['React', 'Node.js', 'Express', 'MongoDB'],
            github: '#',
            external: '#',
        },
        {
            title: 'AI Content Generator',
            description: 'An AI-powered tool that helps marketers generate blog posts, social media captions, and product descriptions using OpenAI\'s GPT-4 API.',
            tech: ['Next.js', 'Tailwind CSS', 'OpenAI API', 'Stripe'],
            github: '#',
            external: '#',
        },
        {
            title: 'Real-time Chat App',
            description: 'A fast and scalable real-time chat application with support for direct messages, channels, and rich media sharing implemented using WebSockets.',
            tech: ['React', 'Socket.io', 'Redis', 'PostgreSQL'],
            github: '#',
            external: '#',
        },
        {
            title: 'Crypto Portfolio Tracker',
            description: 'A mobile-first web app to track cryptocurrency investments, view real-time charts, and set price alerts across various exchanges.',
            tech: ['Vue.js', 'Firebase', 'CoinGecko API', 'Tailwind'],
            github: '#',
            external: '#',
        },
        {
            title: 'Task Management CLI',
            description: 'A command-line interface tool for developers to manage their daily tasks, integrate with GitHub issues, and track time.',
            tech: ['Node.js', 'Commander.js', 'Chalk', 'GitHub API'],
            github: '#',
            external: '',
        },
        {
            title: 'Weather App',
            description: 'A beautifully designed weather application with interactive maps, hourly forecasts, and severe weather warnings.',
            tech: ['React', 'Framer Motion', 'OpenWeather API'],
            github: '#',
            external: '#',
        }
    ];

    return (
        <section id="projects" className="py-24 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 flex flex-col items-center text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4 justify-center">
                        <span className="text-neon-blue font-mono text-xl">02.</span>
                        Some Things I've Built
                    </h2>
                    <p className="text-slate-400 mt-4 max-w-2xl">
                        A diverse portfolio of projects ranging from web applications to command-line tools.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            whileHover={{ y: -10, rotate: index % 2 === 0 ? 1 : -1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ type: "spring", stiffness: 100, damping: 15, delay: index * 0.1 }}
                        >
                            <div className="glass-card p-8 h-full flex flex-col group relative overflow-hidden transition-all duration-300 hover:shadow-playful-pink/20 hover:border-playful-pink/30">
                                {/* Hover gradient effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-neon-purple/5 to-playful-pink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex justify-between items-center mb-8">
                                        <motion.div
                                            className="text-neon-blue"
                                            whileHover={{ scale: 1.2, rotate: 10 }}
                                        >
                                            <Folder size={40} />
                                        </motion.div>
                                        <div className="flex gap-4 items-center">
                                            {project.github && (
                                                <a href={project.github} className="text-slate-400 hover:text-neon-blue transition-colors">
                                                    <Github size={20} />
                                                </a>
                                            )}
                                            {project.external && (
                                                <a href={project.external} className="text-slate-400 hover:text-neon-blue transition-colors">
                                                    <ExternalLink size={20} />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold mb-3 group-hover:text-neon-blue transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-slate-400 mb-6 flex-grow text-sm leading-relaxed">
                                        {project.description}
                                    </p>

                                    <ul className="flex flex-wrap gap-3 font-mono text-xs text-slate-500 mt-auto">
                                        {project.tech.map((tech, i) => (
                                            <li key={i}>{tech}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
