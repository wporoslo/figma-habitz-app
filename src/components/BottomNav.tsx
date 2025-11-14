import { Home, Plus, TrendingUp } from "lucide-react";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BottomNavProps extends HTMLAttributes<HTMLDivElement> {
	selected?: "home" | "add" | "trends";
}

export function BottomNav({
	selected = "home",
	className,
	...props
}: BottomNavProps) {
	return (
		<div
			className={cn(
				"inline-flex items-center justify-center gap-12 rounded-full border-2 border-border-primary bg-surface-brand-contrast shadow-[0_4px_0_0_rgba(0,0,0,1)] w-[280px] h-[72px]",
				className,
			)}
			{...props}
		>
			<button
				type="button"
				className="flex items-center justify-center w-12 h-12 text-icon-primary"
				aria-label="Home"
			>
				<Home
					className={cn(
						"w-6 h-6",
						selected === "home" ? "fill-current" : "fill-transparent",
					)}
				/>
			</button>
			<button
				type="button"
				className="flex items-center justify-center w-16 h-16 rounded-full bg-surface-invert"
				aria-label="Add"
			>
				<Plus className="w-8 h-8 text-icon-invert" strokeWidth={3} />
			</button>
			<button
				type="button"
				className="flex items-center justify-center w-12 h-12 text-icon-primary"
				aria-label="Trends"
			>
				<TrendingUp
					className={cn(
						"w-6 h-6",
						selected === "trends" ? "fill-current" : "fill-transparent",
					)}
				/>
			</button>
		</div>
	);
}
