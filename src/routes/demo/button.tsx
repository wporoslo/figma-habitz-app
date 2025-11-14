import { createFileRoute } from "@tanstack/react-router";
import Button from "@/components/Button";

export const Route = createFileRoute("/demo/button")({
	component: ButtonDemo,
});

function ButtonDemo() {
	return (
		<div className="min-h-screen bg-neutral-300 p-8">
			<div className="max-w-6xl mx-auto">
				<h1 className="text-4xl font-bold mb-2 text-text-primary">
					Button Component
				</h1>
				<p className="text-text-contrast mb-8">
					Design system button component with multiple variants and states
				</p>

				{/* Primary Variant */}
				<section className="mb-12">
					<h2 className="text-2xl font-semibold mb-4 text-text-primary">
						Primary
					</h2>
					<div className="flex flex-wrap gap-4 items-start">
						<div className="flex flex-col items-center gap-2">
							<Button variant="primary">button</Button>
							<span className="text-sm text-text-contrast">default</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<div className="hover:cursor-pointer">
								<Button variant="primary">button</Button>
							</div>
							<span className="text-sm text-text-contrast">hover</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button variant="primary" className="ring-2 ring-offset-2">
								button
							</Button>
							<span className="text-sm text-text-contrast">focused</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button
								variant="primary"
								className="active:bg-button-primary-pressed"
							>
								button
							</Button>
							<span className="text-sm text-text-contrast">pressed</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button variant="primary" disabled>
								button
							</Button>
							<span className="text-sm text-text-contrast">disabled</span>
						</div>
					</div>
				</section>

				{/* Secondary Variant */}
				<section className="mb-12">
					<h2 className="text-2xl font-semibold mb-4 text-text-primary">
						Secondary
					</h2>
					<div className="flex flex-wrap gap-4 items-start">
						<div className="flex flex-col items-center gap-2">
							<Button variant="secondary">button</Button>
							<span className="text-sm text-text-contrast">default</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<div className="hover:cursor-pointer">
								<Button variant="secondary">button</Button>
							</div>
							<span className="text-sm text-text-contrast">hover</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button variant="secondary" className="ring-2 ring-offset-2">
								button
							</Button>
							<span className="text-sm text-text-contrast">focused</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button
								variant="secondary"
								className="active:bg-button-secondary-pressed"
							>
								button
							</Button>
							<span className="text-sm text-text-contrast">pressed</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button variant="secondary" disabled>
								button
							</Button>
							<span className="text-sm text-text-contrast">disabled</span>
						</div>
					</div>
				</section>

				{/* Tertiary Variant */}
				<section className="mb-12">
					<h2 className="text-2xl font-semibold mb-4 text-text-primary">
						Tertiary
					</h2>
					<div className="flex flex-wrap gap-4 items-start">
						<div className="flex flex-col items-center gap-2">
							<Button variant="tertiary">button</Button>
							<span className="text-sm text-text-contrast">default</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<div className="hover:cursor-pointer">
								<Button variant="tertiary">button</Button>
							</div>
							<span className="text-sm text-text-contrast">hover</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button variant="tertiary" className="ring-2 ring-offset-2">
								button
							</Button>
							<span className="text-sm text-text-contrast">focused</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button
								variant="tertiary"
								className="active:bg-button-secondary-pressed"
							>
								button
							</Button>
							<span className="text-sm text-text-contrast">pressed</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button variant="tertiary" disabled>
								button
							</Button>
							<span className="text-sm text-text-contrast">disabled</span>
						</div>
					</div>
				</section>

				{/* Size Variants */}
				<section className="mb-12">
					<h2 className="text-2xl font-semibold mb-4 text-text-primary">
						Sizes
					</h2>
					<div className="flex flex-wrap gap-4 items-end">
						<div className="flex flex-col items-center gap-2">
							<Button variant="primary" size="small">
								Small
							</Button>
							<span className="text-sm text-text-contrast">small</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button variant="primary" size="medium">
								Medium
							</Button>
							<span className="text-sm text-text-contrast">medium</span>
						</div>
						<div className="flex flex-col items-center gap-2">
							<Button variant="primary" size="large">
								Large
							</Button>
							<span className="text-sm text-text-contrast">large</span>
						</div>
					</div>
				</section>

				{/* Interactive Examples */}
				<section className="mb-12">
					<h2 className="text-2xl font-semibold mb-4 text-text-primary">
						Interactive Examples
					</h2>
					<div className="flex flex-wrap gap-4">
						<Button
							variant="primary"
							onClick={() => alert("Primary button clicked!")}
						>
							Click me
						</Button>
						<Button
							variant="secondary"
							onClick={() => alert("Secondary button clicked!")}
						>
							Click me
						</Button>
						<Button
							variant="tertiary"
							onClick={() => alert("Tertiary button clicked!")}
						>
							Click me
						</Button>
					</div>
				</section>
			</div>
		</div>
	);
}
