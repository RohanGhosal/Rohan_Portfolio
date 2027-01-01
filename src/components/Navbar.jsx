import { ArrowUpRight, Github } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href="#home" aria-label="Rohan Ghosal, home">
          <span className="monogram" aria-hidden="true">RG</span>
          <span>Rohan Ghosal</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-social" href="https://github.com/RohanGhosal" target="_blank" rel="noreferrer">
          <Github size={17} aria-hidden="true" /> <span>GitHub</span> <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
