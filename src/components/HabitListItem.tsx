import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CheckCircleIcon } from "./HabitProgressIcon";

interface HabitListItemProps extends HTMLAttributes<HTMLDivElement> {
	icon: ReactNode;
	title: string;
	metaContent?: string;
	state?: "idle" | "completed";
}

export function HabitListItem({
	icon,
	title,
	metaContent,
	state = "idle",
	className,
	...props
}: HabitListItemProps) {
	return (
		<div
			className={cn(
				"flex items-center gap-4 px-6 py-4 bg-surface-primary",
				className,
			)}
			{...props}
		>
			{icon}
			<div className="flex items-center gap-1 flex-1">
				<h3 className="flex-1 h-6 overflow-hidden text-ellipsis whitespace-nowrap font-title font-bold text-lg leading-6 text-text-primary">
					{title}
				</h3>
				{state === "completed" ? (
					<div className="flex items-center justify-center w-6 h-6">
						<CheckCircleIcon />
					</div>
				) : (
					metaContent && (
						<span className="text-text-contrast text-right font-title font-bold text-base leading-6 lowercase">
							{metaContent}
						</span>
					)
				)}
			</div>
		</div>
	);
}
