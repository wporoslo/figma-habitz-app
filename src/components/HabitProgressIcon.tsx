import { Bed, Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HabitProgressIconProps {
	progress?: number;
	icon?: ReactNode;
	bgColor?: string;
	progressColor?: string;
	className?: string;
}

export function HabitProgressIcon({
	progress = 0,
	icon,
	bgColor = "bg-surface-compliments-gold-1",
	progressColor = "surface-user-green-2",
	className,
}: HabitProgressIconProps) {
	const progressDegrees = (progress / 100) * 360;

	return (
		<div className={cn("w-12 h-12 relative flex-shrink-0", className)}>
			<div
				className={cn("absolute inset-[3px] rounded-full", bgColor)}
				aria-hidden="true"
			/>

			<svg
				className="absolute inset-0 w-12 h-12 -rotate-90"
				viewBox="0 0 48 48"
				fill="none"
			>
				<circle
					cx="24"
					cy="24"
					r="22.32"
					stroke={`var(--color-${progressColor})`}
					strokeWidth="3.36"
					opacity="0.25"
					fill="none"
				/>
				{progress > 0 && (
					<circle
						cx="24"
						cy="24"
						r="22.32"
						stroke={`var(--color-${progressColor})`}
						strokeWidth="3.36"
						fill="none"
						strokeDasharray={`${(progressDegrees / 360) * (2 * Math.PI * 22.32)} ${2 * Math.PI * 22.32}`}
						strokeLinecap="round"
					/>
				)}
			</svg>

			{icon && (
				<div className="absolute inset-0 flex items-center justify-center">
					{icon}
				</div>
			)}
		</div>
	);
}

export function HydrateIcon() {
	return (
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
			<path
				d="M15.6818 6C15.8341 6 15.9795 6.0661 16.0841 6.18225C16.1863 6.29835 16.2386 6.45375 16.225 6.6108L15.4023 16.4578C15.3295 17.3297 14.6204 18 13.7523 18H9.95455C9.10613 18 8.3982 17.3297 8.32525 16.4578L7.502 6.6108C7.4889 6.45375 7.54025 6.29835 7.64355 6.18225C7.7468 6.0661 7.89275 6 8.04545 6H15.6818ZM9.38205 9.4758C9.75 9.6867 10.2045 9.6469 10.5341 9.37735C11.3113 8.73515 12.4159 8.73515 13.1932 9.37735C13.5023 9.6469 13.9568 9.6867 14.3454 9.4758L14.9182 9.14765L15.0863 7.1039H8.64L8.8091 9.14765L9.38205 9.4758ZM8.92205 10.4977L9.41205 16.3617C9.43635 16.6524 9.67229 16.875 9.95455 16.875H13.7523C14.0545 16.875 14.2909 16.6524 14.3159 16.3617L14.8045 10.4977C14.0636 10.8867 13.1659 10.7953 12.5113 10.2539C12.1318 9.9422 11.5954 9.9422 11.2159 10.2539C10.5613 10.7953 9.66408 10.8867 8.92205 10.4977Z"
				fill="currentColor"
			/>
		</svg>
	);
}

export function RestIcon() {
	return <Bed className="w-6 h-6 text-icon-primary" />;
}

export function CheckCircleIcon() {
	return (
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
			<path
				d="M11.4281 15.9281C10.9172 16.4391 10.0828 16.4391 9.57187 15.9281L6.57187 12.9281C6.06094 12.4172 6.06094 11.5828 6.57187 11.0719C7.08281 10.5609 7.91719 10.5609 8.42813 11.0719L10.5 13.1437L15.5719 8.07187C16.0828 7.56094 16.9172 7.56094 17.4281 8.07187C17.9391 8.58281 17.9391 9.41719 17.4281 9.92813L11.4281 15.9281ZM24 12C24 18.6281 18.6281 24 12 24C5.37188 24 0 18.6281 0 12C0 5.37188 5.37188 0 12 0C18.6281 0 24 5.37188 24 12ZM12 2.25C6.61406 2.25 2.25 6.61406 2.25 12C2.25 17.3859 6.61406 21.75 12 21.75C17.3859 21.75 21.75 17.3859 21.75 12C21.75 6.61406 17.3859 2.25 12 2.25Z"
				fill="#29E682"
			/>
		</svg>
	);
}
