import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'

export default function Contact() {
  return (
    <section className="shell section" id="contact">
      <div className="contact-panel">
        <div>
          <p className="eyebrow">03 / CONTACT</p>
          <h2>Let's connect<span>.</span></h2>
          <p>I'm open to paid software engineering internships and entry-level graduate roles after June 2027, especially Java backend and full-stack development.</p>
        </div>
        <div className="contact-links">
          <a href="mailto:rohanghosal03@gmail.com"><Mail size={20} aria-hidden="true" /><span>Send an email<small>rohanghosal03@gmail.com</small></span><ArrowUpRight size={18} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/rohanghosal/" target="_blank" rel="noreferrer"><Linkedin size={20} aria-hidden="true" /><span>LinkedIn<small>Professional profile</small></span><ArrowUpRight size={18} aria-hidden="true" /></a>
          <a href="https://github.com/RohanGhosal" target="_blank" rel="noreferrer"><Github size={20} aria-hidden="true" /><span>GitHub<small>RohanGhosal</small></span><ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
