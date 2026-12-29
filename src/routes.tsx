import type { RouteObject } from "react-router"
import App, { CVPage, HomePage } from "./App"
import DenMapCaseStudy from "./DenMapCaseStudy"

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
