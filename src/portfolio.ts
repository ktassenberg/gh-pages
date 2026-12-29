import alchemite from "./assets/alchemite.webp"
import denmap from "./assets/denmap.webp"
import ichnite from "./assets/ichnite.webp"
import bragg from "./assets/bragg.webp"
import models from "./assets/models.webp"
import pore from "./assets/pore.webp"

export const contact = {
  email: "ktassenberg@hotmail.com",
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
  title: string
  category: "Engineering" | "Research"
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

export const projects: Project[] = [
  {
    title: "Alchemite",
    category: "Engineering",
    organisation: "Intellegens",
    image: alchemite,
    summary:
      "I lead front-end development for a machine learning platform used by scientists and engineers.",
    detail:
      "I built React and TypeScript interfaces and the Python services behind them. Today I coordinate front-end projects, maintain the codebase and work to make the platform easier to use for customers with different levels of technical experience.",
    skills: ["React", "TypeScript", "Python"],
  },
  {
    title: "DenMap",
    category: "Research",
    repository: denMapRepository,
    caseStudy: denMapCaseStudy,
    organisation: "University of Leicester · Rolls-Royce",
    image: denmap,
    summary:
      "I built an image analysis tool that automatically locates dendrite cores in single-crystal alloys.",
    detail:
      "As an alloy solidifies, it forms branching structures called dendrites. I used OpenCV template matching to map their centres across large images and built a desktop interface so researchers could review the results without writing code.",
    skills: ["Python", "OpenCV", "GUI design"],
    paper: "denmap",
  },
  {
    title: "Ichnite",
    category: "Engineering",
    organisation: "Intellegens",
    image: ichnite,
    summary:
      "I developed the analysis framework that became the foundation for Alchemite extensions.",
    detail:
      "Researchers work with very different kinds of data. Ichnite supported molecular structures written in SMILES notation, time series, CALPHAD thermodynamic data and images within a single framework.",
    skills: ["Scientific data", "SMILES", "CALPHAD"],
  },
  {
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
  { title: "Languages", items: "Python, TypeScript, JavaScript, C and C++" },
  { title: "Web development", items: "React, Vite, Next.js, FastAPI, Connexion and SQLAlchemy" },
  {
    title: "Machine learning",
    items: "TensorFlow, Keras, scikit-learn, Bayesian optimisation and on-device inference",
  },
  {
    title: "Scientific computing",
    items: "NumPy, SciPy, OpenCV, Numba, Matplotlib and native Python extensions",
  },
  {
    title: "Materials & imaging",
    items: "CALPHAD, Kawin, Code_Aster, neutron imaging, electron microscopy and X-ray tomography",
  },
  {
    title: "Hardware & desktop",
    items: "ADC circuit design, soldering, USB interfacing, wxWidgets and desktop interfaces",
  },
]

export const experience = [
  {
    dates: "2025 – present",
    title: "Lead Full Stack Engineer",
    company: "Intellegens",
    text: "I lead front-end work on Alchemite, coordinating usability improvements and keeping the codebase up to date with security standards.",
  },
  {
    dates: "2024 – 2025",
    title: "Full Stack Engineer",
    company: "Intellegens",
    text: "I developed React and TypeScript interfaces alongside the Python services that power them.",
  },
  {
    dates: "2022 – 2024",
    title: "Machine Learning Engineer",
    company: "Intellegens",
    text: "I ran machine learning models on low-power devices, built Ichnite and contributed to Alchemite’s Bayesian optimisation algorithms.",
  },
  {
    dates: "2018 – 2022",
    title: "Teaching, laboratory & software roles",
    text: "I helped integrate a CCD detector in 2018–19, trained microscope users as a laboratory technician in 2019–20 and taught practical classes and statistics tutorials from 2019 to 2022.",
  },
]

export const education = [
  {
    dates: "2016 – 2022",
    title: "PhD in Materials Science",
    company: "University of Leicester",
    text: "I studied metal matrix nanocomposites and aluminium casting. I wrote Python software to analyse imaging data and built a USB data acquisition circuit.",
  },
  {
    dates: "2012 – 2016",
    title: "Master of Physics with Nanoscience and Technology",
    company: "University of Leicester",
    text: "Upper second-class honours (2:1). My studies included quantum mechanics, nanostructures and advanced materials.",
  },
]
