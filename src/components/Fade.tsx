import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface FadeProps extends HTMLAttributes<HTMLDivElement> {
	orientation?: "landscape" | "portrait";
}

export function Fade({
	orientation = "landscape",
	className,
	...props
}: FadeProps) {
	return (
		<div
			className={cn(
				"flex items-center justify-center flex-shrink-0 pointer-events-none",
				orientation === "landscape" ? "w-full h-[216px]" : "w-[216px] h-full",
				className,
			)}
			{...props}
		>
			<div
				className={cn(
					"flex-shrink-0",
					orientation === "landscape"
						? "w-full h-[216px] bg-gradient-to-b from-surface-primary/0 to-surface-primary"
						: "w-[216px] h-full bg-gradient-to-r from-surface-primary/0 to-surface-primary",
				)}
			/>
		</div>
	);
}
