import { Button } from "@/components/ui/button";

export default function Hero({
	title = "Francis — Web & Mobile App Developer",
	subtitle = "I design, build, and scale performant products for the web and mobile.",
	ctaPrimaryText = "Work with me",
	ctaSecondaryText = "View portfolio",
	onPrimaryClick,
	onSecondaryClick,
}) {
	return (
		<section className="relative overflow-hidden">
			<div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_50%_-100px,rgba(0,0,0,0.08),transparent_60%)] dark:bg-[radial-gradient(1200px_600px_at_50%_-100px,rgba(255,255,255,0.08),transparent_60%)]" />
			<div className="container mx-auto px-6 py-24 sm:py-28">
				<div className="mx-auto max-w-3xl text-center">
					<p className="mb-3 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
						Available for new projects Q4
					</p>
					<h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
						{title}
					</h1>
					<p className="mt-4 text-base text-muted-foreground sm:text-lg">
						{subtitle}
					</p>
					<div className="mt-8 flex items-center justify-center gap-3">
						<Button size="lg" onClick={onPrimaryClick}>
							{ctaPrimaryText}
						</Button>
						<Button size="lg" variant="secondary" onClick={onSecondaryClick}>
							{ctaSecondaryText}
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
} 