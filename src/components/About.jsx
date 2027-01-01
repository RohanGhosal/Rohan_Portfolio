import { createElement } from 'react'
import { Code2, Server, Database, Cloud, GraduationCap, Award, ArrowUpRight } from 'lucide-react'

const skills = [
  { Icon: Server, title: 'Backend & APIs', items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'JDBC', 'Maven'] },
  { Icon: Database, title: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL'] },
  { Icon: Code2, title: 'Frontend & languages', items: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS'] },
  { Icon: Cloud, title: 'Tools & fundamentals', items: ['Git', 'GitHub', 'Docker', 'Postman', 'AWS foundations', 'DSA', 'OOP', 'DBMS'] },
]

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="shell section">
        <div className="section-heading">
          <div><p className="eyebrow">02 / ABOUT &amp; SKILLS</p><h2>A little about me<span>.</span></h2></div>
          <p>Curious about building reliable, maintainable systems and learning technologies through hands-on projects.</p>
        </div>
        <div className="about-grid">
          <div className="about-bio">
            <p>I'm Rohan, a Computer Science and Engineering student at IPS Academy, Indore. My focus is Java backend development, with experience building full-stack learning projects and deploying them for others to explore.</p>
            <p>I enjoy working with REST APIs, database models, debugging and taking an application from local development to a live demo. I’m also exploring Python and practical AI integrations.</p>
            <div className="education"><GraduationCap size={25} strokeWidth={1.7} aria-hidden="true" /><div><strong>B.Tech, Computer Science &amp; Engineering</strong><span>IPS Academy, Indore · 2023–2027</span></div></div>
            <div className="certifications">
              <h3><Award size={19} aria-hidden="true" /> Certifications &amp; training</h3>
              <ul>
                <li><a href="https://www.credly.com/badges/7e74db33-b3f1-41df-a8fb-4718ed68eb3d/public_url" target="_blank" rel="noreferrer">AWS Academy Graduate – AWS Academy Cloud Foundations <ArrowUpRight size={15} aria-hidden="true" /></a></li>
                <li>IIT Bombay Spoken Tutorial – Python</li>
                <li>DevTown – Data Science Training</li>
              </ul>
            </div>
          </div>
          <div className="skill-grid">
            {skills.map(({ Icon, title, items }) => (
              <div className="skill-card" key={title}>
                {createElement(Icon, { size: 23, strokeWidth: 1.6, "aria-hidden": true })}
                <h3>{title}</h3>
                <ul className="tech-list">{items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
