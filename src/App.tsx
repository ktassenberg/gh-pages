import { useEffect, useRef, useState } from "react"
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useMatches } from "react-router"
import { twMerge } from "tailwind-merge"
import {
  ActionIcon,
  Burger,
  Button,
  Modal,
  SegmentedControl,
  SimpleGrid,
  Timeline,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core"
import { useClickOutside, useDisclosure } from "@mantine/hooks"
import {
  IconArrowDown,
  IconArrowRight,
  IconArrowUp,
  IconArrowUpRight,
  IconBrandGithub,
  IconBrain,
  IconCode,
  IconCpu,
  IconDeviceDesktopCode,
  IconDownload,
  IconMail,
  IconMathFunction,
  IconMicroscope,
  IconMoon,
  IconSchool,
  IconSun,
} from "@tabler/icons-react"
import {
  contact,
  education,
  experience,
  filterProjects,
  personalProjects,
  projects,
  publications,
  skills,
  type Project,
  type ProjectFilter,
  type RepositoryProject,
} from "./portfolio"
import portrait from "./assets/karl.webp"
import lattice from "./assets/lattice.svg"
import styles from "./App.module.css"

const homePath = "/"
const cvPath = homePath + "cv/"
const cvSections = [
  { label: "Selected work", href: "#work" },
  { label: "Technical skills", href: "#skills" },
  { label: "Experience and education", href: "#experience" },
  { label: "Publications", href: "#publications" },
]

const contentWidth = "mx-auto w-(--content)"
const sectionSpacing = "py-[clamp(52px,5.4vw,80px)] narrow:py-[42px]"
const linkLayout =
  "flex items-center gap-2 text-[.94rem] leading-normal font-[550] hover:underline underline-offset-4 [&_svg]:shrink-0 [&_svg]:stroke-[1.8]"
const profileLink = twMerge(linkLayout, "tablet:text-[.88rem] hover:text-footer-accent")
const darkOutline =
  "dark:[--button-color:var(--teal)] dark:[--button-bd:1px_solid_var(--teal)] dark:[--button-hover:var(--muted-surface)]"

const ThemeToggle = () => {
  const scheme = useComputedColorScheme("light", { getInitialValueInEffect: false })
  const { toggleColorScheme } = useMantineColorScheme()
  return (
    <ActionIcon
      type="button"
      variant="outline"
      size={36}
      className="shrink-0 border-accent text-accent hover:bg-muted-surface"
      onClick={toggleColorScheme}
      aria-label="Dark mode"
      aria-pressed={scheme === "dark"}
    >
      {scheme === "dark" ? <IconSun size={19} aria-hidden /> : <IconMoon size={19} aria-hidden />}
    </ActionIcon>
  )
}

export const Header = () => {
  const { pathname } = useLocation()
  const [opened, { toggle, close }] = useDisclosure()
  const header = useClickOutside<HTMLElement>(close)
  const burger = useRef<HTMLButtonElement>(null)
  return (
    <header
      className="sticky top-0 z-10 border-b [border-bottom-style:solid] border-rule bg-header-surface text-ink"
      ref={header}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && opened) {
          close()
          burger.current?.focus()
        }
      }}
    >
      <div
        className={twMerge(
          contentWidth,
          "flex h-[calc(var(--bar)-1px)] items-center gap-[clamp(28px,4vw,65px)] tablet:gap-5 compact:gap-2.5",
        )}
      >
        <Link
          to={homePath}
          className="mr-auto pb-[5px] font-serif text-[2.35rem] leading-none font-bold tracking-[-.08em] narrow:text-[2rem]"
          onClick={close}
          aria-label="KT. Karl Tassenberg home"
        >
          KT<span className="text-accent">.</span>
        </Link>
        <Burger
          ref={burger}
          className="hidden compact:order-1 compact:flex"
          opened={opened}
          onClick={toggle}
          aria-expanded={opened}
          aria-controls="navigation"
          aria-label="Navigation menu"
          size="sm"
        />
        <nav
          id="navigation"
          className="flex items-center gap-[clamp(24px,3vw,46px)] text-[.96rem] font-[530]
            tablet:gap-5 tablet:text-[.9rem]
            compact:absolute compact:top-full compact:left-0 compact:hidden compact:w-full compact:bg-surface
            compact:pt-2.5 compact:pb-4 compact:shadow-[0_12px_18px_var(--shadow)] compact:data-[open=true]:block
            compact:[&_a]:block compact:[&_a]:px-[7%] compact:[&_a]:py-[11px] compact:[&_a]:text-base"
          data-open={opened}
          aria-label="Main"
        >
          <Link to={pathname === homePath ? "#projects" : homePath + "#projects"} onClick={close}>
            Projects
          </Link>
          <NavLink
            to={cvPath}
            className="aria-[current=page]:text-accent aria-[current=page]:underline aria-[current=page]:underline-offset-[5px]"
            onClick={close}
          >
            CV
          </NavLink>
        </nav>
        <Button
          component={Link}
          to="#contact"
          variant="outline"
          className={twMerge(darkOutline, "h-10 px-[17px] narrow:h-9 narrow:px-[11px]")}
          onClick={close}
          leftSection={<IconMail size={18} aria-hidden />}
        >
          Get in touch
        </Button>
        <ThemeToggle />
      </div>
    </header>
  )
}

const Profiles = () => {
  return (
    <>
      <a className={profileLink} href={contact.github}>
        <IconBrandGithub size={21} aria-hidden />
        GitHub
      </a>
      <a className={profileLink} href={contact.researchGate}>
        <IconSchool size={22} aria-hidden />
        ResearchGate
      </a>
    </>
  )
}

const Introduction = () => {
  return (
    <section
      className="overflow-hidden border-b [border-bottom-style:solid] border-rule bg-hero-surface bg-[radial-gradient(ellipse_45%_96%_at_75%_49%,var(--hero-glow),transparent)]"
      aria-labelledby="name"
    >
      <div
        className={twMerge(
          contentWidth,
          "grid grid-cols-[60%_40%] items-center py-[clamp(40px,4vw,58px)] tablet:grid-cols-[63%_37%] narrow:grid-cols-1 narrow:gap-[38px] narrow:py-[46px] narrow:text-center",
        )}
      >
        <div className="relative z-[1]">
          <h1 id="name" className="narrow:text-[clamp(2.36rem,10.6vw,3.6rem)]">
            Karl Tassenberg<span className="text-accent">.</span>
          </h1>
          <p
            className="mt-2 mb-[19px] text-[clamp(1.12rem,1.78vw,1.52rem)] leading-[1.4]
            font-[540] tracking-[-.027em] text-balance text-accent
            narrow:mx-auto narrow:mt-2.5 narrow:mb-[15px] narrow:max-w-[24em]"
          >
            Lead Full Stack Engineer &amp; Materials Scientist
          </p>
          <p className="max-w-[565px] text-[clamp(1rem,1.34vw,1.15rem)] leading-[1.73] tablet:max-w-[95%] narrow:mx-auto narrow:max-w-[32em] narrow:leading-[1.62]">
            I lead front-end development for Alchemite at{" "}
            <strong className="font-semibold text-ink">Intellegens</strong> and build tools for
            scientific analysis.
          </p>
          <div className="mt-[31px] flex flex-wrap items-center gap-[26px] text-ink tablet:gap-[18px] compact:gap-x-[14px] narrow:mt-[23px] narrow:justify-center narrow:gap-x-[22px] phone:mx-auto phone:max-w-[300px]">
            <Button
              component={Link}
              to="#projects"
              size="md"
              className="mr-1 narrow:mr-0 phone:w-full"
              rightSection={<IconArrowDown size={18} aria-hidden />}
            >
              View projects
            </Button>
            <Button
              component={Link}
              to={cvPath}
              variant="outline"
              size="md"
              className={darkOutline}
            >
              View CV
            </Button>
          </div>
        </div>
        <div className="relative grid w-[72%] max-w-[280px] place-items-center justify-self-center tablet:w-[80%] narrow:row-start-1 narrow:w-[clamp(155px,43vw,205px)]">
          <img
            src={lattice}
            alt=""
            aria-hidden="true"
            width="580"
            height="420"
            className="pointer-events-none absolute h-auto w-[178%] max-w-none"
          />
          <img
            src={portrait}
            alt="Karl Tassenberg"
            width="800"
            height="800"
            fetchPriority="high"
            className="relative h-auto w-full rounded-full shadow-[0_10px_30px_var(--shadow)]"
          />
        </div>
      </div>
    </section>
  )
}

const Tags = ({ skills }: { skills: string[] }) => (
  <ul className="mt-auto flex list-none flex-wrap gap-2 p-0 pt-2">
    {skills.map(skill => (
      <li
        key={skill}
        className="rounded-md bg-muted-surface px-2.5 py-1 text-[.79rem] font-medium text-body"
      >
        {skill}
      </li>
    ))}
  </ul>
)

const RepositoryCard = ({ project }: { project: RepositoryProject }) => (
  <article className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] rounded-[15px] border border-solid border-rule bg-paper narrow:grid-cols-1">
    <img
      className="h-full min-h-[240px] w-full rounded-l-[14px] object-cover narrow:h-auto narrow:min-h-0 narrow:rounded-t-[14px] narrow:rounded-bl-none"
      src={project.image}
      alt=""
      width="1200"
      height="500"
    />
    <div className="grid gap-3 p-[clamp(24px,4vw,48px)]">
      <p className="text-[.81rem] leading-[1.4] font-[625] text-accent">{project.context}</p>
      <h3 className="font-serif text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.16] font-semibold tracking-[-.035em]">
        {project.title}
      </h3>
      <p>{project.summary}</p>
      <p>{project.outcome}</p>
      <Tags skills={project.skills} />
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-4">
        {project.caseStudy && (
          <Button
            component={Link}
            to={project.caseStudy}
            rightSection={<IconArrowRight size={18} aria-hidden />}
          >
            Read case study
          </Button>
        )}
        <a className={twMerge(linkLayout, "text-accent")} href={project.repository}>
          <IconBrandGithub size={18} aria-hidden />
          View source on GitHub
        </a>
        {project.paper && (
          <a
            className={twMerge(linkLayout, "text-accent")}
            href={"https://doi.org/" + publications[project.paper].doi}
          >
            Read the paper <IconArrowUpRight size={18} aria-hidden />
          </a>
        )}
      </div>
    </div>
  </article>
)

const PersonalProjects = () => (
  <section
    id="projects"
    tabIndex={-1}
    className={twMerge(contentWidth, sectionSpacing)}
    aria-labelledby="projects-title"
  >
    <h2 id="projects-title">Personal projects</h2>
    <div className="grid gap-6">
      {personalProjects.map(project => (
        <RepositoryCard key={project.repository} project={project} />
      ))}
    </div>
  </section>
)

const CVIntroduction = () => (
  <section className={styles.cvIntro} aria-labelledby="cv-title">
    <div className={styles.section}>
      <h1 id="cv-title">Curriculum vitae</h1>
      <p className={styles.role}>Karl Tassenberg · Lead Full Stack Engineer</p>
      <Button
        component="a"
        href={contact.cv}
        download
        size="md"
        leftSection={<IconDownload size={19} aria-hidden />}
      >
        Download CV
      </Button>
      <nav className={styles.cvSections} aria-label="CV sections">
        {cvSections.map(({ label, href }) => (
          <Link className={styles.link} key={href} to={href}>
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
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className={styles.sectionHead}>
        <h2 id="work-title">Selected work</h2>
        <SegmentedControl
          data={["All", "Engineering", "Research"]}
          color="ocean"
          radius="xl"
          classNames={{ root: styles.filter, label: styles.filterLabel }}
          value={filter}
          onChange={setFilter}
          withItemsBorders={false}
          aria-label="Filter projects"
        />
      </div>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl" aria-live="polite">
        {visible.map((project, index) => (
          <article key={project.title} className={styles.card}>
            <img
              className={styles.cover}
              src={project.image}
              alt=""
              width="1200"
              height="500"
              loading={index > 1 ? "lazy" : "eager"}
            />
            <div className={styles.cardBody}>
              <p className={styles.caption}>
                {project.category} <span> / </span> {project.organisation}
              </p>
              <h3>
                <button
                  className={styles.open}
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
        classNames={{ title: styles.modalTitle }}
      >
        {selected && (
          <div className={styles.detail}>
            <img className={styles.cover} src={selected.image} alt="" width="1200" height="500" />
            <p className={styles.caption}>{selected.organisation}</p>
            <p>{selected.summary}</p>
            <p>{selected.detail}</p>
            <Tags skills={selected.skills} />
            {selected.caseStudy && (
              <Link className={styles.link} to={selected.caseStudy}>
                Read case study <IconArrowRight size={18} aria-hidden />
              </Link>
            )}
            {selected.repository && (
              <a className={styles.link} href={selected.repository}>
                View source on GitHub <IconArrowUpRight size={18} aria-hidden />
              </a>
            )}
            {selected.paper && (
              <a
                className={styles.link}
                href={"https://doi.org/" + publications[selected.paper].doi}
              >
                Read related paper <IconArrowUpRight size={18} aria-hidden />
              </a>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}

const skillIcons = [
  IconCode,
  IconDeviceDesktopCode,
  IconBrain,
  IconMathFunction,
  IconMicroscope,
  IconCpu,
]

const Skills = () => {
  return (
    <section id="skills" className={styles.tinted} aria-labelledby="skills-title">
      <div className={styles.section}>
        <h2 id="skills-title">Technical skills</h2>
        <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing={42} verticalSpacing={34}>
          {skills.map(({ title, items }, index) => {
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
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={64}>
        {(["Experience", "Education"] as const).map(heading => (
          <section key={heading} aria-label={heading}>
            <h2>{heading}</h2>
            <Timeline active={0} bulletSize={13} lineWidth={2}>
              {(heading === "Experience" ? experience : education).map(item => (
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
        <a href={"https://doi.org/" + paper.doi} key={paper.doi} className={styles.paper}>
          <span className={styles.caption}>{paper.year}</span>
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

export const HomePage = () => (
  <>
    <Introduction />
    <PersonalProjects />
  </>
)

export const CVPage = () => (
  <>
    <CVIntroduction />
    <Work />
    <Skills />
    <Career />
    <Publications />
  </>
)

const App = () => {
  const { pathname, hash } = useLocation()
  const previousPathname = useRef(pathname)
  const main = useRef<HTMLElement>(null)
  const title = useMatches().at(-1)?.handle

  useEffect(() => {
    if (typeof title === "string") document.title = title

    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname
      const target = document.getElementById(hash.slice(1)) ?? main.current
      target?.focus({ preventScroll: true })
    }
  }, [pathname, hash, title])

  return (
    <>
      <a href="#main" className="fixed top-[-100px] left-5 z-20 bg-surface p-2.5 focus:top-3">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <footer id="contact" className="bg-footer-surface text-footer-ink">
        <div className={twMerge(contentWidth, sectionSpacing)}>
          <div className="mb-[30px] flex items-center justify-between gap-5 narrow:mb-6 phone:flex-wrap">
            <h2 className="mb-0 text-footer-ink">Get in touch</h2>
            <Link className={twMerge(profileLink, "text-footer-accent")} to="#top">
              Back to top <IconArrowUp size={18} aria-hidden />
            </Link>
          </div>
          <div className="mt-[31px] flex flex-wrap items-center gap-[26px] tablet:gap-[18px] compact:gap-x-[14px] narrow:mt-[23px] narrow:gap-x-[22px]">
            <a
              className={twMerge(profileLink, "mr-1 narrow:mr-0 phone:w-full")}
              href={"mailto:" + contact.email}
            >
              <IconMail size={21} aria-hidden />
              {contact.email}
            </a>
            <Profiles />
          </div>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  )
}

export default App
