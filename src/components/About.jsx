import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Smartphone } from 'lucide-react';

const About = () => {
    const skills = [
        { name: 'Web Dev', items: ['HTML', 'CSS', 'JavaScript', 'React.js'], icon: <Layout className="text-neon-blue" /> },
        { name: 'AI/ML & Data', items: ['Python', 'Machine Learning', 'Data Science'], icon: <Database className="text-neon-purple" /> },
        { name: 'Programming', items: ['C', 'C++'], icon: <Code2 className="text-pink-500" /> },
        { name: 'Other', items: ['SQL', 'RDBMS', 'Cybersecurity', 'AWS', 'Vercel'], icon: <Smartphone className="text-green-400" /> },
    ];

    return (
        <section id="about" className="py-24 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
                        <span className="text-neon-blue font-mono text-xl">01.</span>
                        About Me
                        <div className="h-[1px] bg-slate-800 flex-1 ml-4 max-w-xs"></div>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-6 text-slate-400 text-lg leading-relaxed"
                    >
                        <p>
                            Hi, I'm Rohan Ghosal, a B.Tech student at IPS Academy, Indore, specializing in Cybersecurity and AI/ML. I'm passionate about tech, with hands-on experience in Frontend Development, Programming & Problem-Solving, and Database Management.
                        </p>
                        <p>
                            I'm currently exploring advanced web development, AI models, and cybersecurity practices. I enjoy building projects, learning new tools, and collaborating with like-minded people. Let's connect and grow together!
                        </p>
                        <p>
                            Here are my top skills and certifications:
                        </p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4 font-mono text-sm text-slate-300">
                            {['AWS Cloud Foundations', 'React.js', 'Python 3.4.3 Training', 'Machine Learning', 'Data Science', 'Vercel'].map((cert, i) => (
                                <li key={i} className="flex items-center gap-2">
                                    <span className="text-neon-blue">▹</span> {cert}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Image/Avatar container */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="relative max-w-sm mx-auto md:mx-0 w-full aspect-square"
                    >
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-neon-blue to-neon-purple opacity-20 blur-2xl"></div>
                        <div className="relative h-full w-full rounded-2xl glass border-slate-700/50 overflow-hidden group">
                            {/* Placeholder for an actual image */}
                            <div className="absolute inset-0 bg-slate-800/50 flex py-10 flex-col items-center justify-center transition-all duration-500 group-hover:scale-105">
                                <div className="w-full px-6 flex flex-col gap-6">
                                    {skills.map((skillGroup, idx) => (
                                        <div key={idx} className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2 font-semibold text-white">
                                                {skillGroup.icon} {skillGroup.name}
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {skillGroup.items.map(item => (
                                                    <span key={item} className="text-xs font-mono px-2 py-1 rounded bg-black/40 text-slate-300 border border-white/5">{item}</span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
