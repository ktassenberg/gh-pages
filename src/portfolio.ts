import alchemite from "./assets/alchemite.webp"
import insight from "./assets/insight.svg"
import denmap from "./assets/denmap.webp"
import ichnite from "./assets/ichnite.webp"
import bragg from "./assets/bragg.webp"
import models from "./assets/models.webp"
import pore from "./assets/pore.webp"
import { cvPath } from "./layout"

export const contact = {
  email: "ktassenberg@hotmail.com",
  linkedin: "https://www.linkedin.com/in/karl-tassenberg-5642111a6/",
  github: "https://github.com/ktassenberg",
  researchGate: "https://www.researchgate.net/profile/Karl-Tassenberg/research",
  cv: import.meta.env.BASE_URL + "Karl_Tassenberg_CV.pdf",
}

export const publications = {
  denmap: {
    title:
      "DenMap single crystal solidification structure feature extraction: Automation and application",
    journal: "Materials Characterization, 171, 110763",
    year: 2021,
    doi: "10.1016/j.matchar.2020.110763",
  },
  pore: {
    title:
      "GAKTpore: Stereological Characterisation Methods for Porous Foams in Biomedical Applications",
    journal: "Materials, 14, 1269",
    year: 2021,
    doi: "10.3390/ma14051269",
  },
  interface: {
    title:
      "Applying Stereological Characterisation to the Solidification Structure of Single Crystal Alloys to Deduce the 3D Macroscopic Solid/Liquid Interface Shape",
    journal: "Characterization of Minerals, Metals, and Materials 2021, pp. 15–25",
    year: 2021,
    doi: "10.1007/978-3-030-65493-1_2",
  },
  bragg: {
    title:
      "2D single crystal Bragg-dip mapping by time-of-flight energy-resolved neutron imaging on IMAT@ISIS",
    journal: "Scientific Reports, 10, 20751",
    year: 2020,
    doi: "10.1038/s41598-020-77572-3",
  },
}

export const denMapRepository = "https://github.com/ktassenberg/DenMap"
const denMapCaseStudy = import.meta.env.BASE_URL + "denmap/"

export type RepositoryProject = {
  title: string
  context: string
  image: string
  summary: string
  outcome: string
  skills: string[]
  repository: string
  caseStudy?: string
  paper?: keyof typeof publications
}

export const personalProjects: RepositoryProject[] = [
  {
    title: "DenMap",
    context: "Materials research with Rolls-Royce",
    image: denmap,
    summary:
      "I built a desktop tool to locate dendrite cores, the centres of branching structures that form as single-crystal alloys solidify.",
    outcome:
      "Researchers used the coordinates to reconstruct the shape of the boundary between solid and liquid metal as an alloy cooled.",
    skills: ["Python", "OpenCV", "Image analysis", "Desktop GUI"],
    repository: denMapRepository,
    caseStudy: denMapCaseStudy,
    paper: "denmap",
  },
]

export type Project = {
  slug: string
  title: string
  category: "Engineering" | "Research"
  demonstration?: { label: string; href: string }
  repository?: string
  caseStudy?: string
  organisation: string
  image: string
  summary: string
  detail: string
  skills: string[]
  paper?: keyof typeof publications
}

export type ProjectFilter = "All" | Project["category"]

export const filterProjects = (items: readonly Project[], filter: ProjectFilter) => {
  return filter === "All" ? items : items.filter(item => item.category === filter)
}

export const projectPath = (slug: string, search = "") => {
  const params = new URLSearchParams(search)
  params.set("project", slug)
  return cvPath + "?" + params
}

export const projectFromSearch = (search: string) => {
  const slugs = new URLSearchParams(search).getAll("project")
  return slugs.length === 1 ? projects.find(project => project.slug === slugs[0]) : undefined
}

export const projects: Project[] = [
  {
    slug: "alchemite",
    title: "Alchemite",
    category: "Engineering",
    organisation: "Intellegens",
    image: alchemite,
    summary:
      "I lead front-end development for a machine learning platform used by scientists and engineers.",
    detail:
      "I plan how the React interface and Python services work together. I migrated the front end to Vite and Vitest and helped move our browser tests to Playwright. Our CI pipeline checks individual components, browser behaviour with mocked APIs and the full application running end to end.",
    skills: ["React", "TypeScript", "Python"],
  },
  {
    slug: "alchemite-insight",
    title: "Alchemite Insight",
    category: "Engineering",
    organisation: "Intellegens",
    image: insight,
    summary:
      "I helped build the Explain feature, which lets scientists ask for a plain-language explanation of a plot.",
    detail:
      "I wrote back-end code to reconstruct plots, including 3D views of how two properties interact. I helped design the AI agent and decide what context it needs to interpret each plot. For the chat interface, I reviewed most front-end changes and selected back-end changes.",
    skills: ["Generative AI", "Data visualisation", "Python"],
    demonstration: {
      label: "Official product demonstration",
      href: "https://intellegens.com/introducing-alchemite-insight-combining-the-power-of-generative-ai-and-advanced-machine-learning-for-rd/",
    },
  },
  {
    slug: "denmap",
    title: "DenMap",
    category: "Research",
    repository: denMapRepository,
    caseStudy: denMapCaseStudy,
    organisation: "University of Leicester · Rolls-Royce",
    image: denmap,
    summary:
      "I built an image analysis tool that automatically locates dendrite cores in single-crystal alloys.",
    detail:
      "I used OpenCV template matching to map the centres of branching structures in alloy samples. In our published study, DenMap achieved over 97% detection accuracy and processed 400-megapixel images within ten minutes.",
    skills: ["Python", "OpenCV", "GUI design"],
    paper: "denmap",
  },
  {
    slug: "ichnite",
    title: "Ichnite",
    category: "Engineering",
    organisation: "Intellegens",
    image: ichnite,
    summary:
      "I developed the analysis framework that became the foundation for Alchemite extensions.",
    detail:
      "With Ichnite, researchers could process molecular structures in SMILES notation, time series, CALPHAD thermodynamic data and images in one system.",
    skills: ["Data engineering", "SMILES", "CALPHAD"],
  },
  {
    slug: "bragg-dip",
    title: "3D Bragg-dip mapping",
    category: "Research",
    organisation: "ISIS Neutron and Muon Source",
    image: bragg,
    summary:
      "I developed an algorithm to map strain and crystal orientation inside single-crystal turbine blades.",
    detail:
      "I worked with neutron time-of-flight images from the IMAT instrument. The 3D mapping algorithm let us study how much crystal orientations vary within a blade, a property known as mosaicity. The related paper describes 2D mapping on IMAT.",
    skills: ["Neutron imaging", "3D mapping", "Crystallography"],
    paper: "bragg",
  },
  {
    slug: "frontier-world-models",
    title: "Frontier/World Models",
    category: "Engineering",
    organisation: "Intellegens",
    image: models,
    summary:
      "I helped generate simulation data to train surrogate models of how joined materials behave under load.",
    detail:
      "I modelled the stresses and strains that developed as three joined materials cooled. I then analysed how the assembly responded to pulling and twisting forces as part of this grant-funded research.",
    skills: ["CALPHAD", "Kawin", "Code_Aster"],
  },
  {
    slug: "gaktpore",
    title: "GAKTPore",
    category: "Research",
    organisation: "University of Leicester",
    image: pore,
    summary:
      "I developed software with Space Park Leicester to detect pores and measure how evenly they are distributed.",
    detail:
      "I applied stereology, a way of learning about three-dimensional structures from two-dimensional images. We used these methods to characterise porous materials, including foams studied for biomedical applications.",
    skills: ["Stereology", "Image analysis", "Materials science"],
    paper: "pore",
  },
]

export const skills = [
  {
    title: "Programming languages",
    icon: "code",
    items: "Python, TypeScript, JavaScript, C and C++",
  },
  {
    title: "Front-end development",
    icon: "desktop",
    items: "React, Vite, Next.js and Tailwind CSS",
  },
  {
    title: "Back end and data",
    icon: "database",
    items:
      "Python services, FastAPI, REST APIs, PostgreSQL, SQLAlchemy, Connexion and data engineering",
  },
  {
    title: "AI and machine learning",
    icon: "brain",
    items:
      "Generative AI, agent design, Bayesian optimisation, PyTorch, TensorFlow, Keras and scikit-learn",
  },
  {
    title: "Testing and automation",
    icon: "tests",
    items: "Unit, integration and end-to-end testing with Vitest, Playwright, Jest and Cypress",
  },
  {
    title: "Development and delivery",
    icon: "delivery",
    items: "Docker, Git, GitHub, CI/CD pipelines and Jira",
  },
  {
    title: "Architecture and leadership",
    icon: "team",
    items:
      "Technical planning, software architecture, code review, mentoring, onboarding and pair programming",
  },
  {
    title: "Scientific computing",
    icon: "science",
    items: "Image analysis, numerical methods, NumPy, SciPy, OpenCV, Numba and Matplotlib",
  },
  {
    title: "Materials and hardware",
    icon: "hardware",
    items:
      "CALPHAD, Kawin, Code_Aster, USB data acquisition, wxWidgets desktop applications and native Python extensions",
  },
] as const

type TimelineEntry = {
  id: string
  dates: string
  title: string
  company?: string
  text: string
  highlights?: string[]
}

export const experience: TimelineEntry[] = [
  {
    id: "lead-full-stack",
    dates: "Jul 2025 – present",
    title: "Lead Full Stack Engineer",
    company: "Intellegens",
    text: "I lead front-end architecture and planning for Alchemite and continue to develop Bayesian optimisation algorithms.",
    highlights: [
      "I mentor engineers through onboarding and pair programming, and review web and scientific code, including the Alchemite Excel add-in.",
      "I migrated the front end from Create React App to Vite, Jest to Vitest and Tailwind CSS v3 to v4. I also refactored React components for automatic memoisation.",
      "I helped build Alchemite Insight’s Explain feature and choose the data its AI agent uses to interpret scientific plots.",
    ],
  },
  {
    id: "full-stack",
    dates: "Jul 2024 – Jul 2025",
    title: "Full Stack Engineer",
    company: "Intellegens",
    text: "I built React and TypeScript interfaces and Python services to bring AI features into scientific analysis.",
    highlights: [
      "I helped migrate browser tests from Cypress to Playwright and reviewed pull requests for correctness and regression coverage.",
      "I contributed to Alchemite’s Bayesian optimisation algorithms.",
    ],
  },
  {
    id: "ml-full-time",
    dates: "Mar 2023 – Jul 2024",
    title: "Machine Learning Engineer (full-time)",
    company: "Intellegens",
    text: "I built Ichnite, developed models for low-power devices and worked on Bayesian optimisation using tree-structured Parzen estimators.",
  },
  {
    id: "ml-part-time",
    dates: "Jun 2022 – Mar 2023",
    title: "Machine Learning Engineer (part-time)",
    company: "Intellegens",
    text: "I joined Intellegens during my doctoral research, developing machine learning and scientific software in Python.",
  },
  {
    id: "earlier-roles",
    dates: "2018 – 2022",
    title: "Teaching, laboratory and software roles",
    text: "I helped integrate a CCD detector in 2018–19, trained microscope users as a laboratory technician in 2019–20 and taught practical classes and statistics tutorials from 2019 to 2022.",
  },
]

export const education: TimelineEntry[] = [
  {
    id: "phd",
    dates: "2016 – 2024",
    title: "PhD in Materials Science",
    company: "University of Leicester",
    text: "I completed my doctoral research in 2022. The university awarded my PhD in 2024 after a successful viva.",
    highlights: [
      "I studied metal matrix nanocomposites and aluminium casting, built a USB data acquisition circuit and wrote Python software to analyse imaging data.",
      "My work with Rolls-Royce and the ISIS Neutron and Muon Source included microscopy, neutron imaging and the analysis of single-crystal alloys.",
    ],
  },
  {
    id: "mphys",
    dates: "2012 – 2016",
    title: "Master of Physics with Nanoscience and Technology",
    company: "University of Leicester",
    text: "Upper second-class honours (2:1). My studies included quantum mechanics, nanostructures and advanced materials.",
  },
]
