import { Bell } from "lucide-react";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface NotificationBellProps extends HTMLAttributes<HTMLButtonElement> {
	hasNotification?: boolean;
}

export function NotificationBell({
	hasNotification = false,
	className,
	...props
}: NotificationBellProps) {
	return (
		<button
			type="button"
			className={cn("relative w-6 h-6 shrink-0", className)}
			aria-label="Notifications"
			{...props}
		>
			<Bell className="w-6 h-6 text-icon-primary" />
			{hasNotification && (
				<span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-surface-brand-heavy-contrast rounded-full" />
			)}
		</button>
	);
}
