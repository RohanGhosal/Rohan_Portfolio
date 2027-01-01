import { ArrowUpRight, Github, ShoppingBag, BriefcaseBusiness, Gamepad2, HeartPulse, ArrowRight } from 'lucide-react'

const projects = [
  {
    title: 'Evermart',
    type: 'E-commerce · Java full stack',
    description: 'A full-stack shopping application with product discovery, a cart, checkout and secure customer-specific order history.',
    highlights: ['Admin-only product management and session authentication', 'Transactional checkout and inventory locking'],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'React'],
    github: 'https://github.com/RohanGhosal/Evermart',
    demo: 'https://evermart-rohan.vercel.app/',
    demoLabel: 'Live demo',
    note: 'Learning project adapted from Telusko’s Spring course. Demo only; no real payments.',
    Icon: ShoppingBag,
    className: 'evermart',
    flow: ['Storefront', 'REST API', 'PostgreSQL'],
  },
  {
    title: 'JobPortal',
    type: 'Job board · Java full stack',
    description: 'A responsive job management dashboard backed by Spring Boot and PostgreSQL, with searchable listings, validation and a REST API.',
    highlights: ['CRUD operations with input validation and error handling', 'Grid and list views, keyword search and sorting'],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'React'],
    github: 'https://github.com/RohanGhosal/JobPortal',
    demo: 'https://jobportal-rohan.vercel.app/',
    demoLabel: 'Live demo',
    note: 'Course-based learning project with a read-only public demo.',
    Icon: BriefcaseBusiness,
    className: 'jobportal',
    flow: ['Dashboard', 'REST API', 'PostgreSQL'],
  },
  {
    title: 'SquadUp',
    type: 'Gaming · Real-time + AI',
    description: 'A gaming collaboration platform for finding teammates using real-time lobbies, semantic matchmaking and toxicity filtering.',
    highlights: ['Socket.IO lobby updates and Clerk authentication', 'In-browser text embeddings and toxicity classification'],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Socket.IO'],
    github: 'https://github.com/RohanGhosal/SquadUp',
    note: 'Project source includes architecture and setup details.',
    Icon: Gamepad2,
    className: 'squadup',
    flow: ['Next.js', 'Socket.IO', 'MongoDB'],
  },
  {
    title: 'AyurSutra',
    type: 'Healthcare · Clinic workflow',
    description: 'An Ayurvedic clinic management prototype that brings patient management, therapy schedules, staff, billing and inventory into one interface.',
    highlights: ['Patient and therapy scheduling workflows', 'Billing, inventory and reporting dashboards'],
    tech: ['HTML', 'CSS', 'JavaScript', 'Workflow UI'],
    github: 'https://github.com/RohanGhosal/AyurSutra',
    demo: 'https://ayur-sutra-lac.vercel.app/',
    demoLabel: 'Live prototype',
    note: 'Public prototype uses a frontend workflow interface.',
    Icon: HeartPulse,
    className: 'ayursutra',
    flow: ['Patients', 'Therapies', 'Billing'],
  },
]

function ProjectCard({ project, number }) {
  const { Icon } = project
  return (
    <article className={`project-card ${project.className}`}>
      <div className="project-banner">
        <div className="project-banner-top">
          <span className="project-symbol"><Icon size={28} strokeWidth={1.65} aria-hidden="true" /></span>
          <span className="project-number">PROJECT / 0{number}</span>
        </div>
        <div className="project-flow" aria-label={`Project flow: ${project.flow.join(' to ')}`}>
          {project.flow.map((part, i) => (
            <span className="flow-piece" key={part}>
              <span>{part}</span>{i < project.flow.length - 1 && <ArrowRight size={15} aria-hidden="true" />}
            </span>
          ))}
        </div>
      </div>
      <div className="project-content">
        <p className="project-type">{project.type}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-highlights">
          {project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
        </ul>
        <ul className="tech-list" aria-label="Technologies">
          {project.tech.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <p className="project-note">{project.note}</p>
        <div className="project-actions">
          {project.demo && <a className="project-link primary-link" href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>}
          <a className="project-link" href={project.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> Source code <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="section shell" id="projects">
      <div className="section-heading">
        <div><p className="eyebrow">01 / SELECTED WORK</p><h2>Projects<span>.</span></h2></div>
        <p>Four projects across backend engineering, real-time systems and workflow design. Explore the source or open a working demo.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, i) => <ProjectCard key={project.title} project={project} number={i + 1} />)}
      </div>
    </section>
  )
}
