import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ListHeading } from "./ListHeading";

interface HabitListProps extends HTMLAttributes<HTMLDivElement> {
	heading: string;
	children: ReactNode;
}

export function HabitList({
	heading,
	children,
	className,
	...props
}: HabitListProps) {
	return (
		<div className={cn("flex flex-col items-start", className)} {...props}>
			<ListHeading text={heading} />
			{children}
		</div>
	);
}
