import { Smile, X } from "lucide-react";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TrendCardProps extends HTMLAttributes<HTMLDivElement> {
	title: string;
	message: string;
	onDismiss?: () => void;
}

export function TrendCard({
	title,
	message,
	onDismiss,
	className,
	...props
}: TrendCardProps) {
	return (
		<div
			className={cn(
				"w-full h-[150px] rounded-lg bg-surface-brand p-4 relative flex-shrink-0",
				className,
			)}
			{...props}
		>
			<Smile className="w-6 h-6 text-icon-primary" />
			<h3 className="font-title font-bold text-2xl leading-8 text-text-primary mt-8">
				{title}
			</h3>
			<p className="font-body font-normal text-base leading-6 text-text-primary mt-2 max-w-[221px]">
				{message}
			</p>
			{onDismiss && (
				<button
					type="button"
					onClick={onDismiss}
					className="absolute top-2 right-2 w-[15px] h-6 text-icon-primary"
					aria-label="Dismiss"
				>
					<X className="w-[15px] h-6" />
				</button>
			)}
		</div>
	);
}
