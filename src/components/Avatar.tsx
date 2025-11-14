import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
	src?: string;
	alt?: string;
	size?: "sm" | "md" | "lg";
}

export function Avatar({
	src,
	alt = "Avatar",
	size = "md",
	className,
	...props
}: AvatarProps) {
	const sizeClasses = {
		sm: "w-8 h-8",
		md: "w-12 h-12",
		lg: "w-16 h-16",
	};

	return (
		<div
			className={cn(
				"rounded-full bg-surface-secondary overflow-hidden shrink-0",
				sizeClasses[size],
				className,
			)}
			{...props}
		>
			{src && (
				<img src={src} alt={alt} className="w-full h-full object-cover" />
			)}
		</div>
	);
}
