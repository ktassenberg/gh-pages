import type { RouteObject } from "react-router"
import App from "./App"
import { CVPage } from "./pages/cv/CVPage"
import DenMapCaseStudy from "./pages/denmap/DenMapCaseStudy"
import { HomePage } from "./pages/home/HomePage"

export const routes: RouteObject[] = [
  {
    Component: App,
    children: [
      {
        index: true,
        Component: HomePage,
        handle: "Karl Tassenberg | Lead Full Stack Engineer & Materials Scientist",
      },
      {
        path: "cv",
        Component: CVPage,
        handle: "Curriculum vitae | Karl Tassenberg",
      },
      {
        path: "denmap",
        Component: DenMapCaseStudy,
        handle: "DenMap case study | Karl Tassenberg",
      },
    ],
  },
]
