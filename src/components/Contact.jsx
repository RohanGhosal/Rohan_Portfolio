import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="py-32 relative">
            <div className="container mx-auto px-6 text-center max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="text-neon-blue font-mono font-medium tracking-wider uppercase text-sm block mb-4">
                        03. What's Next?
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>

                    <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                        Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <a
                        href="mailto:rohanghosal03@gmail.com"
                        className="inline-block glass px-8 py-4 rounded-full font-medium text-white hover:bg-neon-purple/10 hover:border-neon-purple/50 transition-all"
                    >
                        Say Hello
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
