import { useState } from "react"
import { Button, Modal, SegmentedControl, SimpleGrid, Timeline } from "@mantine/core"
import {
  IconArrowRight,
  IconArrowUpRight,
  IconBrain,
  IconCode,
  IconCpu,
  IconDeviceDesktopCode,
  IconDownload,
  IconDatabase,
  IconGitBranch,
  IconTestPipe,
  IconUsers,
  IconMicroscope,
} from "@tabler/icons-react"
import { Link } from "react-router"
import { Tags } from "../../components/Tags"
import {
  contact,
  education,
  experience,
  filterProjects,
  projects,
  publications,
  skills,
  type Project,
  type ProjectFilter,
} from "../../portfolio"

const cvSections = [
  { label: "Selected work", href: "#work" },
  { label: "Technical skills", href: "#skills" },
  { label: "Experience and education", href: "#experience" },
  { label: "Publications", href: "#publications" },
]

const CVIntroduction = () => (
  <section className="cv-intro" aria-labelledby="cv-title">
    <div className="cv-section">
      <h1 id="cv-title">Curriculum vitae</h1>
      <p className="cv-role">Karl Tassenberg · Lead Full Stack Engineer</p>
      <Button
        component="a"
        href={contact.cv}
        download
        size="md"
        leftSection={<IconDownload size={19} aria-hidden />}
      >
        Download CV
      </Button>
      <nav className="cv-sections" aria-label="CV sections">
        {cvSections.map(({ label, href }) => (
          <Link className="cv-link" key={href} to={href}>
            {label}
          </Link>
        ))}
      </nav>
    </div>
  </section>
)

export const Work = () => {
  const [filter, setFilter] = useState<ProjectFilter>("All")
  const [selected, setSelected] = useState<Project | null>(null)
  const visible = filterProjects(projects, filter)
  return (
    <section id="work" className="cv-section" aria-labelledby="work-title">
      <div className="cv-section-head">
        <h2 id="work-title">Selected work</h2>
        <SegmentedControl
          data={["All", "Engineering", "Research"]}
          color="ocean"
          radius="xl"
          classNames={{ root: "cv-filter", label: "cv-filter-label" }}
          value={filter}
          onChange={setFilter}
          withItemsBorders={false}
          aria-label="Filter projects"
        />
      </div>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl" aria-live="polite">
        {visible.map((project, index) => (
          <article key={project.title} className="cv-card">
            <img
              className="cv-cover"
              src={project.image}
              alt=""
              width="1200"
              height="500"
              loading={index > 1 ? "lazy" : "eager"}
            />
            <div className="cv-card-body">
              <p className="cv-caption">
                {project.category} <span> / </span> {project.organisation}
              </p>
              <h3>
                <button
                  className="cv-open"
                  onClick={() => setSelected(project)}
                  aria-haspopup="dialog"
                >
                  {project.title}
                  <IconArrowUpRight size={24} aria-hidden />
                </button>
              </h3>
              <p>{project.summary}</p>
              <Tags skills={project.skills} />
            </div>
          </article>
        ))}
      </SimpleGrid>
      <Modal
        opened={!!selected}
        title={selected?.title}
        size="lg"
        centered
        onClose={() => setSelected(null)}
        padding="xl"
        radius="lg"
        closeButtonProps={{ "aria-label": "Close project" }}
        classNames={{ title: "cv-modal-title" }}
      >
        {selected && (
          <div className="cv-detail">
            <img className="cv-cover" src={selected.image} alt="" width="1200" height="500" />
            <p className="cv-caption">{selected.organisation}</p>
            <p>{selected.summary}</p>
            <p>{selected.detail}</p>
            <Tags skills={selected.skills} />
            {selected.demonstration && (
              <a className="cv-link" href={selected.demonstration.href}>
                {selected.demonstration.label} <IconArrowUpRight size={18} aria-hidden />
              </a>
            )}
            {selected.caseStudy && (
              <Link className="cv-link" to={selected.caseStudy}>
                Read case study <IconArrowRight size={18} aria-hidden />
              </Link>
            )}
            {selected.repository && (
              <a className="cv-link" href={selected.repository}>
                View source on GitHub <IconArrowUpRight size={18} aria-hidden />
              </a>
            )}
            {selected.paper && (
              <a className="cv-link" href={"https://doi.org/" + publications[selected.paper].doi}>
                Read related paper <IconArrowUpRight size={18} aria-hidden />
              </a>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}

const skillIcons = {
  code: IconCode,
  desktop: IconDeviceDesktopCode,
  database: IconDatabase,
  brain: IconBrain,
  tests: IconTestPipe,
  delivery: IconGitBranch,
  team: IconUsers,
  science: IconMicroscope,
  hardware: IconCpu,
}

const Skills = () => {
  return (
    <section id="skills" className="cv-tinted" aria-labelledby="skills-title">
      <div className="cv-section">
        <h2 id="skills-title">Technical skills</h2>
        <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing={42} verticalSpacing={34}>
          {skills.map(({ title, items, icon }) => {
            const Icon = skillIcons[icon]
            return (
              <div key={title} className="cv-skill">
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
    <div id="experience" className="cv-section">
      <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-16 narrow:grid-cols-1">
        {(["Experience", "Education"] as const).map(heading => (
          <section key={heading} aria-label={heading}>
            <h2>{heading}</h2>
            <Timeline active={0} bulletSize={13} lineWidth={2}>
              {(heading === "Experience" ? experience : education).map(item => (
                <Timeline.Item key={item.id}>
                  <div className="cv-entry">
                    <p className="cv-caption">{item.dates}</p>
                    <h3>{item.title}</h3>
                    {item.company && <strong>{item.company}</strong>}
                    <p>{item.text}</p>
                    {item.highlights && (
                      <ul>
                        {item.highlights.map(highlight => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          </section>
        ))}
      </div>
    </div>
  )
}

const Publications = () => {
  return (
    <section className="cv-section" id="publications" aria-labelledby="papers-title">
      <div className="cv-section-head">
        <h2 id="papers-title">Selected publications</h2>
        <a className="cv-link" href={contact.researchGate}>
          All on ResearchGate <IconArrowUpRight size={18} aria-hidden />
        </a>
      </div>
      {Object.values(publications).map(paper => (
        <a href={"https://doi.org/" + paper.doi} key={paper.doi} className="cv-paper">
          <span className="cv-caption">{paper.year}</span>
          <div>
            <h3>{paper.title}</h3>
            <p>{paper.journal}</p>
          </div>
          <IconArrowUpRight aria-hidden />
        </a>
      ))}
    </section>
  )
}

export const CVPage = () => (
  <>
    <CVIntroduction />
    <Work />
    <Skills />
    <Career />
    <Publications />
  </>
)
