import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import { createTheme, MantineProvider } from "@mantine/core"
import "@fontsource-variable/inter"
import "@fontsource-variable/source-serif-4"
import { routes } from "./routes"
import "./index.css"

const theme = createTheme({
  fontFamily: "'Inter Variable', sans-serif",
  headings: { fontFamily: "'Source Serif 4 Variable', Georgia, serif" },
  primaryColor: "ocean",
  primaryShade: { light: 6, dark: 7 },
  colors: {
    ocean: [
      "#eef9f8",
      "#dbf2ef",
      "#bce4e0",
      "#8ed1cd",
      "#5bb7b6",
      "#29959a",
      "#006b79",
      "#005a67",
      "#004a56",
      "#003e49",
    ],
  },
  defaultRadius: "md",
  respectReducedMotion: true,
})

const root = document.getElementById("root")!
const router = createBrowserRouter(routes)

createRoot(root).render(
  <StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="auto">
      <RouterProvider router={router} />
    </MantineProvider>
  </StrictMode>,
)
