import type { ReactNode } from "react"
import { twMerge } from "tailwind-merge"
import { contentWidth } from "../layout"

export const CaseStudy = ({ children }: { children: ReactNode }) => (
  <article className="text-[clamp(1rem,1.3vw,1.12rem)] leading-[1.75] [&_a:not([class])]:font-[550] [&_a:not([class])]:text-accent [&_a:not([class])]:underline [&_a:not([class])]:underline-offset-[.18em] [&_a:hover]:decoration-2">
    {children}
  </article>
)

type CaseStudyHeroProps = {
  title: string
  eyebrow: string
  subtitle: string
  children: ReactNode
  actions: ReactNode
  figure: ReactNode
}

export const CaseStudyHero = ({
  title,
  eyebrow,
  subtitle,
  children,
  actions,
  figure,
}: CaseStudyHeroProps) => (
  <header className="border-b [border-bottom-style:solid] border-rule bg-hero-surface">
    <div
      className={twMerge(
        contentWidth,
        "grid grid-cols-[1.15fr_1fr] items-center gap-[clamp(32px,6vw,86px)] py-[clamp(36px,4vw,62px)] narrow:grid-cols-1",
      )}
    >
      <div>
        <p className="mb-2.5 text-[.86rem] font-[625] text-accent">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="mt-2 mb-5 text-[clamp(1.25rem,2.1vw,1.65rem)] leading-[1.35] font-[540] tracking-[-.025em] text-accent">
          {subtitle}
        </p>
        {children}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 text-[.95rem] [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1.5">
          {actions}
        </div>
      </div>
      {figure}
    </div>
  </header>
)

export const CaseStudyBody = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto w-[min(var(--content),740px)] py-[clamp(42px,5.4vw,80px)] [&>section+section]:mt-[clamp(36px,4vw,56px)] [&_figure]:my-7 [&_h2]:mb-[18px] [&_h2]:text-[clamp(1.9rem,3vw,2.45rem)] [&_p+p]:mt-[1em]">
    {children}
  </div>
)

type CaseStudyFigureProps = {
  src: string
  width: number
  height: number
  alt: string
  openLabel: string
  loading?: "eager" | "lazy"
  children: ReactNode
}

export const CaseStudyFigure = ({
  src,
  width,
  height,
  alt,
  openLabel,
  loading,
  children,
}: CaseStudyFigureProps) => (
  <figure className="mx-0 my-0">
    <a className="block rounded-[10px]" href={src} aria-label={openLabel}>
      <img
        className="block h-auto w-full cursor-zoom-in rounded-[10px]"
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading={loading}
      />
    </a>
    <figcaption className="mt-3 text-[.88rem] leading-[1.55]">{children}</figcaption>
  </figure>
)

export const CaseStudyMetrics = ({
  metrics,
}: {
  metrics: readonly { label: string; value: string }[]
}) => (
  <dl className="mx-0 my-6 grid grid-cols-3 gap-[22px] border-y [border-block-style:solid] border-rule bg-paper p-6 narrow:grid-cols-1">
    {metrics.map(({ label, value }) => (
      <div key={label} className="flex flex-col gap-2 narrow:gap-1">
        <dt className="text-[.93rem] leading-normal">{label}</dt>
        <dd className="order-first m-0 font-serif text-[clamp(1.65rem,3vw,2rem)] leading-[1.15] font-semibold tracking-[-.04em] text-accent">
          {value}
        </dd>
      </div>
    ))}
  </dl>
)
