import { useEffect, useState } from "react"
import {
  Button,
  Divider,
  Modal,
  SegmentedControl,
  SimpleGrid,
  TextInput,
  Timeline,
  UnstyledButton,
} from "@mantine/core"
import {
  IconArrowRight,
  IconArrowUpRight,
  IconBrain,
  IconCheck,
  IconLink,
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
import { useClipboard } from "@mantine/hooks"
import { Link, useLocation, useNavigate } from "react-router"
import { Tags } from "../../components/Tags"
import {
  contact,
  education,
  experience,
  filterProjects,
  projectFromSearch,
  projectPath,
  projects,
  publications,
  skills,
  type ProjectFilter,
} from "../../portfolio"

const cvSections = [
  { label: "Experience and education", href: "#experience" },
  { label: "Technical skills", href: "#skills" },
  { label: "Selected work", href: "#work" },
  { label: "Publications", href: "#publications" },
]

const CVIntroduction = () => (
  <section className="cv-intro" aria-labelledby="cv-title">
    <div className="cv-section">
      <h1 id="cv-title">Curriculum vitae</h1>
      <p className="cv-role">Karl Tassenberg · Lead Full Stack Engineer</p>
      <Button
        component="a"
        className="phone:px-3"
        href={contact.cv}
        download
        size="md"
        leftSection={<IconDownload size={19} aria-hidden />}
      >
        Download CV (PDF, 2 pages)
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

const CopyProjectLink = ({ slug }: { slug: string }) => {
  const url = new URL(projectPath(slug), "https://ktassenberg.co.uk").href
  const { copy, copied, error } = useClipboard()
  return (
    <div className="mt-2">
      <Divider />
      <UnstyledButton className="cv-link" onClick={() => copy(url)}>
        {copied ? <IconCheck size={18} aria-hidden /> : <IconLink size={18} aria-hidden />}
        {copied ? "Link copied" : "Copy project link"}
      </UnstyledButton>
      <div role="status" className="sr-only">
        {copied ? "Link copied" : error && "Copy the project link manually from the field below."}
      </div>
      {error && (
        <TextInput
          mt="sm"
          label="Copy this project link manually"
          classNames={{ label: "mb-2" }}
          autoFocus
          readOnly
          value={url}
          onFocus={event => event.currentTarget.select()}
        />
      )}
    </div>
  )
}

export const Work = () => {
  const { search, hash, state } = useLocation()
  const navigate = useNavigate()
  const selected = projectFromSearch(search)
  const [filter, setFilter] = useState<ProjectFilter>(state?.projectFilter ?? "All")
  // Forward navigation may reopen a project hidden by a newly chosen filter.
  if (selected && filter !== "All" && selected.category !== filter) setFilter("All")
  const visible = filterProjects(projects, filter)

  const params = new URLSearchParams(search)
  const invalidProject = !selected && params.has("project")
  params.delete("project")
  const cleanSearch = params.toString()
  useEffect(() => {
    if (invalidProject) {
      void navigate({ search: cleanSearch, hash }, { replace: true, preventScrollReset: true })
    }
  }, [invalidProject, cleanSearch, hash, navigate])

  const closeProject = () => {
    // Only a grid selection is guaranteed to have a CV entry immediately behind it.
    if (state?.projectFilter) void navigate(-1)
    else void navigate({ search: cleanSearch, hash }, { replace: true, preventScrollReset: true })
  }

  return (
    <section id="work" tabIndex={-1} className="cv-section" aria-labelledby="work-title">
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
                  id={"project-" + project.slug}
                  onClick={() => {
                    void navigate(projectPath(project.slug, search), {
                      state: { projectFilter: filter },
                      preventScrollReset: true,
                    })
                  }}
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
        onClose={closeProject}
        returnFocus={false}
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
            <CopyProjectLink key={selected.slug} slug={selected.slug} />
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
    <section id="skills" tabIndex={-1} className="cv-tinted" aria-labelledby="skills-title">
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
    <div id="experience" tabIndex={-1} className="cv-section">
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
    <section className="cv-section" id="publications" tabIndex={-1} aria-labelledby="papers-title">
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
    <Career />
    <Skills />
    <Work />
    <Publications />
  </>
)
