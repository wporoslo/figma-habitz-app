import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ListHeadingProps extends HTMLAttributes<HTMLDivElement> {
	text: string;
}

export function ListHeading({ text, className, ...props }: ListHeadingProps) {
	return (
		<div
			className={cn(
				"flex items-start gap-2 px-6 py-3 border-b-2 border-border-primary",
				className,
			)}
			{...props}
		>
			<h2 className="font-title font-bold text-2xl leading-8 text-text-primary">
				{text}
			</h2>
		</div>
	);
}
