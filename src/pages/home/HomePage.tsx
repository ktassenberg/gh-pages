import { Button } from "@mantine/core"
import {
  IconArrowDown,
  IconArrowRight,
  IconArrowUpRight,
  IconBrandGithub,
  IconMapPin,
} from "@tabler/icons-react"
import { Link } from "react-router"
import { twMerge } from "tailwind-merge"
import { Tags } from "../../components/Tags"
import { contentWidth, cvPath, darkOutline, linkLayout, sectionSpacing } from "../../layout"
import {
  personalProjects,
  projectPath,
  publications,
  type RepositoryProject,
} from "../../portfolio"
import portrait from "./karl.webp"
import lattice from "./lattice.svg"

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
            className="mt-2 text-[clamp(1.12rem,1.78vw,1.52rem)] leading-[1.4]
            font-[540] tracking-[-.027em] text-balance text-accent
            narrow:mx-auto narrow:mt-2.5 narrow:max-w-[24em]"
          >
            Lead Full Stack Engineer &amp; Materials Scientist
          </p>
          <p className="mt-1.5 mb-[19px] flex items-center gap-1.5 text-[.94rem] narrow:mb-[15px] narrow:justify-center">
            <IconMapPin size={17} stroke={1.7} aria-hidden />
            Northampton, United Kingdom
          </p>
          <p className="max-w-[565px] text-[clamp(1rem,1.34vw,1.15rem)] leading-[1.73] tablet:max-w-[95%] narrow:mx-auto narrow:max-w-[32em] narrow:leading-[1.62]">
            I lead front-end development for Alchemite at{" "}
            <strong className="font-semibold text-ink">Intellegens</strong>, combining software
            architecture, technical leadership and applied AI. I build React interfaces and Python
            services that help scientists and engineers analyse complex data.
          </p>
          <Link
            to={projectPath("alchemite-insight")}
            className={twMerge(linkLayout, "mt-3 w-fit text-balance text-accent narrow:mx-auto")}
          >
            Explore my work on Alchemite Insight <IconArrowUpRight size={17} aria-hidden />
          </Link>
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

export const HomePage = () => (
  <>
    <Introduction />
    <PersonalProjects />
  </>
)
