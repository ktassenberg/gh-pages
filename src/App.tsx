import { useRef, useState } from 'react'
import { Burger, Button, Modal, SegmentedControl, SimpleGrid, Timeline } from '@mantine/core'
import { useClickOutside, useDisclosure } from '@mantine/hooks'
import {
  IconArrowDown, IconArrowUp, IconArrowUpRight, IconBrandGithub, IconBrain, IconCode, IconCpu,
  IconDeviceDesktopCode, IconDownload, IconMail, IconMathFunction, IconMicroscope, IconSchool,
} from '@tabler/icons-react'
import {
  contact, education, experience, filterProjects, personalProjects, projects, publications, skills,
  type Project, type ProjectFilter, type RepositoryProject,
} from './portfolio'
import portrait from './assets/karl.webp'
import styles from './App.module.css'

const homePath = import.meta.env.BASE_URL
const cvPath = homePath + 'cv/'
const cvSections = [
  { label: 'Selected work', href: '#work' },
  { label: 'Technical skills', href: '#skills' },
  { label: 'Experience and education', href: '#experience' },
  { label: 'Publications', href: '#publications' },
]

type PortfolioPage = 'home' | 'cv'

export const Header = ({ page = 'home' }: { page?: PortfolioPage }) => {
  const [opened, { toggle, close }] = useDisclosure()
  const header = useClickOutside<HTMLElement>(close)
  const burger = useRef<HTMLButtonElement>(null)
  return (
    <header className={styles.header} ref={header}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) close() }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && opened) {
          close()
          burger.current?.focus()
        }
      }}>
      <div className={styles.bar}>
        <a href={homePath} className={styles.logo} onClick={close} aria-label="KT. Karl Tassenberg home">
          KT<span>.</span>
        </a>
        <Burger ref={burger} className={styles.menu} opened={opened} onClick={toggle}
          aria-expanded={opened} aria-controls="navigation" aria-label="Navigation menu" size="sm" />
        <nav id="navigation" className={styles.nav} data-open={opened} aria-label="Main">
          <a href={page === 'home' ? '#projects' : homePath + '#projects'} onClick={close}>
            Projects
          </a>
          <a href={cvPath} aria-current={page === 'cv' ? 'page' : undefined} onClick={close}>
            CV
          </a>
        </nav>
        <Button component="a" href="#contact" variant="outline" className={styles.contactButton}
          onClick={close} leftSection={<IconMail size={18} aria-hidden />}>Get in touch</Button>
      </div>
    </header>
  )
}

const Profiles = () => {
  return (
    <>
      <a className={styles.profile} href={contact.github}>
        <IconBrandGithub size={21} aria-hidden />GitHub
      </a>
      <a className={styles.profile} href={contact.researchGate}>
        <IconSchool size={22} aria-hidden />ResearchGate
      </a>
    </>
  )
}

const Introduction = () => {
  return (
    <section className={styles.hero} aria-labelledby="name">
      <div className={styles.intro}>
        <div>
          <h1 id="name">Karl Tassenberg<span>.</span></h1>
          <p className={styles.role}>Lead Full Stack Engineer &amp; Materials Scientist</p>
          <p className={styles.bio}>
            I lead front-end development for Alchemite at <strong>Intellegens</strong> and build
            tools for scientific analysis.
          </p>
          <div className={styles.actions}>
            <Button component="a" href="#projects" size="md"
              rightSection={<IconArrowDown size={18} aria-hidden />}>
              View projects
            </Button>
            <Button component="a" href={cvPath} variant="outline" size="md">
              View CV
            </Button>
          </div>
        </div>
        <div className={styles.portrait}>
          <img src={portrait} alt="Karl Tassenberg" width="800" height="800" fetchPriority="high" />
        </div>
      </div>
    </section>
  )
}

const Tags = ({ skills }: { skills: string[] }) => (
  <ul className={styles.tags}>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
)

const RepositoryCard = ({ project }: { project: RepositoryProject }) => (
  <article className={styles.repository}>
    <img className={styles.repositoryImage} src={project.image} alt="" width="1200" height="500" />
    <div className={styles.repositoryBody}>
      <p className={styles.caption}>{project.context}</p>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <p>{project.sourceNotes}</p>
      <Tags skills={project.skills} />
      <div className={styles.repositoryLinks}>
        <Button component="a" href={project.repository}
          leftSection={<IconBrandGithub size={18} aria-hidden />}>
          View source on GitHub
        </Button>
        {project.paper && (
          <a className={styles.link} href={'https://doi.org/' + publications[project.paper].doi}>
            Read the paper <IconArrowUpRight size={18} aria-hidden />
          </a>
        )}
      </div>
    </div>
  </article>
)

const PersonalProjects = () => (
  <section id="projects" className={styles.section} aria-labelledby="projects-title">
    <h2 id="projects-title">Personal projects</h2>
    <div className={styles.repositories}>
      {personalProjects.map(project => <RepositoryCard key={project.repository} project={project} />)}
    </div>
  </section>
)

const CVIntroduction = () => (
  <section className={styles.cvIntro} aria-labelledby="cv-title">
    <div className={styles.section}>
      <h1 id="cv-title">Curriculum vitae</h1>
      <p className={styles.role}>Karl Tassenberg · Lead Full Stack Engineer</p>
      <Button component="a" href={contact.cv} download size="md"
        leftSection={<IconDownload size={19} aria-hidden />}>
        Download CV
      </Button>
      <nav className={styles.cvSections} aria-label="CV sections">
        {cvSections.map(({ label, href }) => <a className={styles.link} key={href} href={href}>{label}</a>)}
      </nav>
    </div>
  </section>
)

export const Work = () => {
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const visible = filterProjects(projects, filter)
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className={styles.sectionHead}>
        <h2 id="work-title">Selected work</h2>
        <SegmentedControl data={['All', 'Engineering', 'Research']} color="ocean" radius="xl"
          classNames={{root: styles.filter, label: styles.filterLabel}}
          value={filter} onChange={setFilter} withItemsBorders={false} aria-label="Filter projects" />
      </div>
      <SimpleGrid cols={{base: 1, sm: 2}} spacing="xl" aria-live="polite">
        {visible.map((project, index) => (
          <article key={project.title} className={styles.card}>
            <img className={styles.cover} src={project.image} alt="" width="1200" height="500"
              loading={index > 1 ? 'lazy' : 'eager'} />
            <div className={styles.cardBody}>
              <p className={styles.caption}>{project.category} <span> / </span> {project.organisation}</p>
              <h3>
                <button className={styles.open} onClick={() => setSelected(project)} aria-haspopup="dialog">
                  {project.title}<IconArrowUpRight size={24} aria-hidden />
                </button>
              </h3>
              <p>{project.summary}</p>
              <Tags skills={project.skills} />
            </div>
          </article>
        ))}
      </SimpleGrid>
      <Modal opened={!!selected} title={selected?.title} size="lg" centered
        onClose={() => setSelected(null)} padding="xl" radius="lg"
        closeButtonProps={{ 'aria-label': 'Close project' }} classNames={{title: styles.modalTitle}}>
        {selected && (
          <div className={styles.detail}>
            <img className={styles.cover} src={selected.image} alt="" width="1200" height="500" />
            <p className={styles.caption}>{selected.organisation}</p>
            <p>{selected.summary}</p>
            <p>{selected.detail}</p>
            <Tags skills={selected.skills} />
            {selected.repository && (
              <a className={styles.link} href={selected.repository}>
                View source on GitHub <IconArrowUpRight size={18} aria-hidden />
              </a>
            )}
            {selected.paper && <a className={styles.link} href={'https://doi.org/' + publications[selected.paper].doi}>
              Read related paper <IconArrowUpRight size={18} aria-hidden />
            </a>}
          </div>
        )}
      </Modal>
    </section>
  )
}

const skillIcons = [IconCode, IconDeviceDesktopCode, IconBrain, IconMathFunction, IconMicroscope, IconCpu]

const Skills = () => {
  return (
    <section id="skills" className={styles.tinted} aria-labelledby="skills-title">
      <div className={styles.section}>
        <h2 id="skills-title">Technical skills</h2>
        <SimpleGrid cols={{base: 1, xs: 2, md: 3}} spacing={42} verticalSpacing={34}>
          {skills.map(({title, items}, index) => {
            const Icon = skillIcons[index]
            return (
              <div key={title} className={styles.skill}>
                <Icon size={26} stroke={1.65} aria-hidden />
                <h3>{title}</h3>
                <p>{items}</p>
              </div>
            )
          })}
        </SimpleGrid>
      </div>
    </section>
  )
}

const Career = () => {
  return (
    <div id="experience" className={styles.section}>
      <SimpleGrid cols={{base: 1, sm: 2}} spacing={64}>
        {(['Experience', 'Education'] as const).map(heading => (
          <section key={heading} aria-label={heading}>
            <h2>{heading}</h2>
            <Timeline active={0} bulletSize={13} lineWidth={2}>
              {(heading === 'Experience' ? experience : education).map(item => (
                <Timeline.Item key={item.title}>
                  <div className={styles.entry}>
                    <p className={styles.caption}>{item.dates}</p>
                    <h3>{item.title}</h3>
                    {item.company && <strong>{item.company}</strong>}
                    <p>{item.text}</p>
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          </section>
        ))}
      </SimpleGrid>
    </div>
  )
}

const Publications = () => {
  return (
    <section className={styles.section} id="publications" aria-labelledby="papers-title">
      <div className={styles.sectionHead}>
        <h2 id="papers-title">Selected publications</h2>
        <a className={styles.link} href={contact.researchGate}>
          All on ResearchGate <IconArrowUpRight size={18} aria-hidden />
        </a>
      </div>
      {Object.values(publications).map(paper => (
        <a href={'https://doi.org/' + paper.doi} key={paper.doi} className={styles.paper}>
          <span className={styles.caption}>{paper.year}</span>
          <div><h3>{paper.title}</h3><p>{paper.journal}</p></div>
          <IconArrowUpRight aria-hidden />
        </a>
      ))}
    </section>
  )
}

const App = ({ page = 'home' }: { page?: PortfolioPage }) => {
  return (
    <>
      <a href="#main" className={styles.skip}>Skip to content</a>
      <Header page={page} />
      <main id="main">
        {page === 'home' ? (
          <>
            <Introduction />
            <PersonalProjects />
          </>
        ) : (
          <>
            <CVIntroduction />
            <Work />
            <Skills />
            <Career />
            <Publications />
          </>
        )}
      </main>
      <footer id="contact" className={styles.footer}>
        <div className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Get in touch</h2>
            <a className={styles.profile} href="#top">Back to top <IconArrowUp size={18} aria-hidden /></a>
          </div>
          <div className={styles.actions}>
            <a className={styles.profile} href={'mailto:' + contact.email}>
              <IconMail size={21} aria-hidden />{contact.email}
            </a>
            <Profiles />
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
