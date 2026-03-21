import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Scene from './Scene';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center pt-20 overflow-hidden relative">
            <Scene />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="text-neon-blue font-mono font-medium tracking-wider uppercase text-sm">
                            Hi, my name is
                        </span>
                    </motion.div>

                    <motion.h1
                        className="text-5xl md:text-7xl font-bold mt-4 mb-6 tracking-tight drop-shadow-lg"
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.1 }}
                    >
                        Rohan Ghosal.
                        <br />
                        <span className="text-gradient leading-tight">B.Tech CSE | Web Dev | AI/ML | Analyst.</span>
                    </motion.h1>

                    <motion.p
                        className="text-slate-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        I'm a B.Tech CSE student at IPS Academy, Indore specializing in Cybersecurity and AI/ML. I'm an aspiring web developer passionate about building projects, learning new tools, and collaborating with like-minded people.
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
                    >
                        <a
                            href="#projects"
                            className="playful-button bg-gradient-to-r from-neon-blue to-neon-purple px-8 py-4 text-white flex items-center gap-2 group shadow-neon-blue/20 shadow-lg"
                        >
                            Check out my work
                            <motion.div
                                animate={{ x: [0, 5, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                            >
                                <ArrowRight size={18} />
                            </motion.div>
                        </a>

                        <a
                            href="#contact"
                            className="playful-button glass px-8 py-4 text-white hover:bg-white/10 flex items-center gap-2"
                        >
                            Contact Me
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
