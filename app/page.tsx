import Link from "next/link"
import Image from "next/image"
import { ArrowRightIcon, CheckIcon, Columns3Icon, FileTextIcon, WorkflowIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { landingPageContent } from "@/app/_data/landing"
import { PricingPlans } from "@/components/ui/PricingPlans"

const featureIcons = {
    canvas: WorkflowIcon,
    docs: FileTextIcon,
    team: Columns3Icon,
}

type FeatureRow = (typeof landingPageContent.features.rows)[number]

function SurfaceMock({ row }: { row: FeatureRow }) {
    const nodes = row.mock.kind === "flowchart" ? row.mock.nodes : []
    const cursorLabel = row.mock.kind === "kanban" ? row.mock.cursorLabel : ""

    return (
        <div className="w-full rounded-lg border border-border/80 bg-card/80 p-4 shadow-2xl md:p-5">
            <div className="flex items-center gap-2 border-b border-border/70 pb-3">
                <span aria-hidden="true" className="size-2 rounded-full bg-primary/80" />
                <span aria-hidden="true" className="size-2 rounded-full bg-cyan-400/80" />
                <span aria-hidden="true" className="size-2 rounded-full bg-emerald-400/80" />
                <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
                    {row.mock.windowTitle}
                </span>
            </div>

            {row.mock.kind === "flowchart" && (
                <div className="flex min-h-64 items-center justify-center rounded-b-md bg-muted/20 px-3 py-8">
                    <div className="flex items-center justify-center gap-2 sm:gap-4">
                        {nodes.map((node, index) => (
                            <div key={node} className="flex items-center gap-2 sm:gap-4">
                                <div
                                    className={`rounded-md border px-3 py-3 text-center text-xs font-medium sm:px-4 ${
                                        index === 0
                                            ? "border-primary/40 bg-primary/10 text-foreground"
                                            : index === 1
                                              ? "border-cyan-400/40 bg-cyan-400/10 text-foreground"
                                              : "border-emerald-400/40 bg-emerald-400/10 text-foreground"
                                    }`}
                                >
                                    {node}
                                </div>
                                {index < nodes.length - 1 && (
                                    <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {row.mock.kind === "document" && (
                <div className="mx-auto mt-4 max-w-md rounded-sm bg-zinc-100 px-5 py-5 text-zinc-900 shadow-inner sm:px-8">
                    <div className="mb-5 flex items-center justify-between border-b border-zinc-300 pb-3 font-mono text-[10px] text-zinc-500">
                        <span>{row.mock.windowTitle}</span>
                        <span>{row.mock.draftStatus}</span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold">{row.mock.documentTitle}</h3>
                    <div className="mt-5 space-y-4">
                        {row.mock.sections.map((section, index) => (
                            <div key={section}>
                                <p className="mb-2 text-xs font-semibold">{section}</p>
                                <div className="space-y-1.5">
                                    <div className="h-1.5 rounded-full bg-zinc-300" />
                                    <div
                                        className={`h-1.5 rounded-full bg-zinc-300 ${
                                            index === 1 ? "w-3/5" : "w-4/5"
                                        }`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {row.mock.kind === "kanban" && (
                <div className="grid min-h-64 grid-cols-3 gap-2 overflow-hidden pt-4 sm:gap-3">
                    {row.mock.columns.map((column, columnIndex) => (
                        <div key={column.title} className="min-w-0 rounded-md bg-muted/35 p-2 sm:p-3">
                            <div className="mb-3 flex items-center justify-between gap-1">
                                <span className="truncate text-[11px] font-medium">{column.title}</span>
                                <span className="font-mono text-[10px] text-muted-foreground">{column.cards.length}</span>
                            </div>
                            <div className="space-y-2">
                                {column.cards.map((card, cardIndex) => (
                                    <div key={card} className="rounded border border-border/70 bg-background p-2.5">
                                        <span
                                            aria-hidden="true"
                                            className={`mb-2 block h-1 w-6 rounded-full ${
                                                columnIndex === 0
                                                    ? "bg-primary"
                                                    : columnIndex === 1
                                                      ? "bg-cyan-400"
                                                      : "bg-emerald-400"
                                            }`}
                                        />
                                        <p className="text-[10px] leading-4 text-foreground sm:text-xs">{card}</p>
                                        {cardIndex === 0 && columnIndex === 1 && (
                                            <div className="mt-2 flex -space-x-1">
                                                <span aria-label={cursorLabel} className="size-4 rounded-full border border-background bg-primary" />
                                                <span aria-hidden="true" className="size-4 rounded-full border border-background bg-cyan-400" />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default function Home() {
    const { hero, audience, features, howItWorks, pricing, closing, footer } = landingPageContent

    return (
        <>
        <main>
            <section
                aria-labelledby="hero-title"
                className="topo-bg flex min-h-[calc(100svh-4.5rem)] flex-col items-center justify-center px-6 py-24 text-center"
            >
                <div className="relative z-0 flex w-full max-w-7xl flex-col items-center">
                    <p className="mb-6 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-primary" />
                        {hero.eyebrow}
                    </p>
                    <h1 id="hero-title" className="max-w-4xl font-heading text-5xl leading-[1.05] font-semibold md:text-7xl">
                        {hero.headline.before}
                        <span className="text-primary">{hero.headline.accent}</span>
                        {hero.headline.after}
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                        {hero.subtitle}
                    </p>
                    <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
                        <Button asChild size="lg" className="h-11 px-5">
                            <Link href="/sign-up">{hero.primaryAction}</Link>
                        </Button>
                        <Button asChild variant="secondary" size="lg" className="h-11 px-5 text-base">
                            <Link href="#how-it-works">{hero.secondaryAction}</Link>
                        </Button>
                    </div>
                    <div className="survey-frame scroll-tilt mt-16 w-full max-w-6xl rounded-lg border border-border/70 bg-card/60 p-1.5 shadow-2xl">
                        <video
                            aria-label={hero.videoLabel}
                            autoPlay
                            muted
                            loop
                            playsInline
                            poster="/videos/hero-poster.jpg"
                            preload="metadata"
                            className="aspect-video w-full rounded-md object-cover"
                        >
                            <source src="/videos/public_videos_hero%20(1).webm" type="video/webm" />
                            <source src="/videos/hero%20(1).mp4" type="video/mp4" />
                        </video>
                    </div>
                </div>
            </section>

            <section aria-label={audience.label} className="border-y border-border/70 bg-card/25 px-6 py-6">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
                    <p className="font-mono text-xs text-muted-foreground">{audience.label}</p>
                    <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-medium sm:gap-x-6">
                        {audience.groups.map((group, index) => (
                            <li key={group} className="flex items-center gap-4 sm:gap-6">
                                <span>{group}</span>
                                {index < audience.groups.length - 1 && (
                                    <span aria-hidden="true" className="size-1 rotate-45 bg-primary/70" />
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section id="product" aria-labelledby="features-title" className="px-6 py-24 md:py-32">
                <div className="mx-auto max-w-7xl">
                    <header className="mx-auto max-w-3xl text-center">
                        <p className="font-mono text-xs text-primary">{features.eyebrow}</p>
                        <h2 id="features-title" className="mt-4 font-heading text-4xl leading-tight font-semibold md:text-5xl">
                            {features.title}
                        </h2>
                    </header>

                    <div className="mt-16 space-y-24 md:mt-24 md:space-y-32">
                        {features.rows.map((row, index) => {
                            const Icon = featureIcons[row.id]
                            const textOrder = index % 2 === 1 ? "lg:order-2" : ""
                            const mockOrder = index % 2 === 1 ? "lg:order-1" : ""

                            return (
                                <article key={row.id} id={row.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                                    <div className={`max-w-xl ${textOrder}`}>
                                        <div className="mb-5 flex size-11 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-primary">
                                            <Icon aria-hidden="true" className="size-5" />
                                        </div>
                                        <h3 className="font-heading text-3xl font-semibold">{row.title}</h3>
                                        <p className="mt-4 leading-7 text-muted-foreground">{row.description}</p>
                                        <ul className="mt-6 space-y-3">
                                            {row.bullets.map((bullet) => (
                                                <li key={bullet} className="flex gap-3 text-sm leading-6 text-foreground/90">
                                                    <CheckIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                                                    <span>{bullet}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className={mockOrder}>
                                        <SurfaceMock row={row} />
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-24 border-t border-border/70 px-6 py-24 md:py-32">
                <div className="mx-auto max-w-7xl">
                    <header className="mx-auto max-w-3xl text-center">
                        <p className="font-mono text-xs text-primary">{howItWorks.eyebrow}</p>
                        <h2 id="how-it-works-title" className="mt-4 font-heading text-4xl leading-tight font-semibold md:text-5xl">
                            {howItWorks.title}
                        </h2>
                    </header>

                    <div className="relative mt-14">
                        <div
                            aria-hidden="true"
                            className="absolute bottom-5 left-5 top-5 w-px bg-gradient-to-b from-primary via-primary/50 to-cyan-400/50 md:bottom-auto md:left-[16.666%] md:right-[16.666%] md:top-5 md:h-px md:w-auto md:bg-gradient-to-r"
                        />
                        <ol className="relative grid gap-8 md:grid-cols-3 md:gap-10">
                            {howItWorks.steps.map((step) => (
                                <li key={step.number} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-4 md:grid-cols-1 md:justify-items-center md:text-center">
                                    <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-primary/50 bg-background font-mono text-xs text-primary shadow-[0_0_0_6px_var(--background)]">
                                        {step.number}
                                    </span>
                                    <div className="pt-1 md:pt-5">
                                        <h3 className="font-heading text-2xl font-semibold">{step.title}</h3>
                                        <p className="mt-3 max-w-sm leading-7 text-muted-foreground md:mx-auto">
                                            {step.description}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            <section id="pricing" aria-labelledby="pricing-title" className="border-y border-border/70 bg-card/20 px-6 py-20 text-center md:py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="font-mono text-xs text-primary">{pricing.eyebrow}</p>
                    <h2 id="pricing-title" className="mt-4 font-heading text-4xl font-semibold tracking-tight md:text-5xl">{pricing.title}</h2>
                    <p className="mt-4 mb-4 text-muted-foreground">{pricing.description}</p>
                    <PricingPlans/>
                </div>
            </section>

            <section aria-labelledby="closing-title" className="topo-bg flex flex-col items-center justify-center gap-8 px-6 py-20 text-center md:min-h-[28rem] md:flex-row md:gap-12 md:py-24 md:text-left">
                <Image
                    src="/brand/image.png"
                    alt={closing.mascotAlt}
                    width={480}
                    height={480}
                    className="size-36 shrink-0 object-contain md:size-48"
                />
                <div className="max-w-2xl">
                    <p className="font-mono text-xs text-primary">{closing.eyebrow}</p>
                    <h2 id="closing-title" className="mt-4 font-heading text-4xl leading-tight font-semibold md:text-5xl">
                        {closing.title}
                    </h2>
                    <p className="mt-4 leading-7 text-muted-foreground">{closing.description}</p>
                    <Button asChild size="lg" className="mt-7 h-11 px-5">
                        <Link href="/sign-up">{closing.action}</Link>
                    </Button>
                </div>
            </section>
        </main>
        <footer className="border-t border-border/70 px-6 py-6 text-center font-mono text-xs text-muted-foreground">
            {footer}
        </footer>
        </>
    )
}