import { useEffect, useRef } from "react"
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useMatches } from "react-router"
import { twMerge } from "tailwind-merge"
import {
  ActionIcon,
  Burger,
  Button,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core"
import { useClickOutside, useDisclosure } from "@mantine/hooks"
import {
  IconArrowUp,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconMoon,
  IconSchool,
  IconSun,
} from "@tabler/icons-react"
import { contentWidth, cvPath, darkOutline, homePath, linkLayout, sectionSpacing } from "./layout"
import { contact, projectFromSearch } from "./portfolio"

const profileLink = twMerge(linkLayout, "tablet:text-[.88rem] hover:text-footer-accent")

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
      <a className={profileLink} href={contact.linkedin}>
        <IconBrandLinkedin size={21} aria-hidden />
        LinkedIn
      </a>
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

const App = () => {
  const { pathname, hash, search, state } = useLocation()
  const project = pathname === cvPath ? projectFromSearch(search) : undefined
  const fromGrid = Boolean(state?.projectFilter)
  const previousLocation = useRef({ pathname, hash, project, fromGrid })
  const main = useRef<HTMLElement>(null)
  const title = useMatches().at(-1)?.handle

  useEffect(() => {
    if (typeof title === "string") {
      document.title = project ? project.title + " | Karl Tassenberg" : title
    }

    const previous = previousLocation.current
    previousLocation.current = { pathname, hash, project, fromGrid }
    if (project) return // The dialog takes focus.
    if (previous.project && previous.pathname === pathname) {
      const card = document.getElementById("project-" + previous.project.slug)
      card?.focus({ preventScroll: true })
      card?.scrollIntoView?.({ block: previous.fromGrid ? "nearest" : "center" })
    } else if (previous.pathname !== pathname || previous.hash !== hash) {
      const target = document.getElementById(hash.slice(1)) ?? main.current
      target?.focus({ preventScroll: true })
    }
  }, [pathname, hash, title, project, fromGrid])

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
