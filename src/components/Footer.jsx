import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-8 text-center border-t border-white/5 bg-zinc-950">
            <div className="container mx-auto px-6 flex flex-col items-center">
                <div className="flex gap-6 mb-6 md:hidden">
                    <a href="https://github.com/RohanGhosal" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-neon-blue transition-colors">
                        <Github size={20} />
                    </a>
                    <a href="https://www.linkedin.com/in/rohan-ghosal-932a9a378" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-neon-blue transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="#" className="text-slate-400 hover:text-neon-blue transition-colors">
                        <Twitter size={20} />
                    </a>
                    <a href="#" className="text-slate-400 hover:text-neon-blue transition-colors">
                        <Mail size={20} />
                    </a>
                </div>

                <a
                    href="https://github.com/RohanGhosal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-slate-500 hover:text-neon-blue transition-colors"
                >
                    Designed & Built by Rohan Ghosal
                </a>
            </div>

            {/* Fixed Left/Right Social Links for Desktop */}
            <div className="hidden md:flex flex-col gap-6 fixed bottom-0 left-10 items-center after:content-[''] after:w-[1px] after:h-24 after:bg-slate-500 z-10">
                <a href="https://github.com/RohanGhosal" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:-translate-y-1 hover:text-neon-blue transition-all">
                    <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/rohan-ghosal-932a9a378" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:-translate-y-1 hover:text-neon-blue transition-all">
                    <Linkedin size={20} />
                </a>
                <a href="#" className="text-slate-400 hover:-translate-y-1 hover:text-neon-blue transition-all mb-4">
                    <Twitter size={20} />
                </a>
            </div>

            <div className="hidden md:flex flex-col gap-6 fixed bottom-0 right-10 items-center after:content-[''] after:w-[1px] after:h-24 after:bg-slate-500 z-10">
                <a href="mailto:rohanghosal03@gmail.com" className="text-slate-400 font-mono text-sm rotate-90 origin-bottom hover:-translate-y-1 hover:text-neon-purple transition-all mb-32">
                    rohanghosal03@gmail.com
                </a>
            </div>
        </footer>
    );
};

export default Footer;
