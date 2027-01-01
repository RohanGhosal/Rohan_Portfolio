import { createElement } from 'react'
import { ArrowDown, ArrowUpRight, Database, Code2, Server, GitBranch } from 'lucide-react'

const stack = [
  { Icon: Code2, name: 'Frontend', detail: 'React · Next.js' },
  { Icon: Server, name: 'Backend', detail: 'Java · Spring Boot · REST' },
  { Icon: Database, name: 'Data', detail: 'PostgreSQL · MongoDB' },
]

export default function Hero() {
  return (
    <section className="hero shell" id="home">
      <div className="hero-copy">
        <div className="status"><span aria-hidden="true" /> Open to paid internships &amp; graduate roles</div>
        <p className="eyebrow hero-kicker">ROHAN GHOSAL <span>/</span> INDORE, INDIA</p>
        <h1>Software developer.<br /><em>Backend first.</em></h1>
        <p className="hero-description">Final-year Computer Science student building web applications with Java, Spring Boot, REST APIs and relational databases. I like making the pieces work together, from a clean API to a usable interface.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={18} aria-hidden="true" /></a>
          <a className="button button-secondary" href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <p className="hero-note">B.Tech CSE · IPS Academy, Indore · Class of 2027</p>
      </div>
      <aside className="stack-panel" aria-label="My development focus">
        <div className="panel-heading"><span>MY DEVELOPMENT FOCUS</span><GitBranch size={18} aria-hidden="true" /></div>
        <div className="stack-list">
          {stack.map(({ Icon, name, detail }, i) => (
            <div className="stack-row" key={name}>
              <div className="stack-icon">{createElement(Icon, { size: 24, strokeWidth: 1.65, "aria-hidden": true })}</div>
              <div><span className="stack-name">{name}</span><span className="stack-detail">{detail}</span></div>
              <span className="stack-index">0{i + 1}</span>
            </div>
          ))}
        </div>
        <div className="panel-foot"><span className="terminal-dollar" aria-hidden="true">&gt;_</span><span>Build. Test. Deploy. Learn.</span></div>
      </aside>
    </section>
  )
}
