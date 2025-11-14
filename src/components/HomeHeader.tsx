import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Avatar } from "./Avatar";
import { NotificationBell } from "./NotificationBell";

interface HomeHeaderProps extends HTMLAttributes<HTMLDivElement> {
	avatarSrc?: string;
	logoSrc?: string;
	hasNotification?: boolean;
}

export function HomeHeader({
	avatarSrc,
	logoSrc = "https://api.builder.io/api/v1/image/assets/TEMP/54cb0d25aa2399cb4706b43c5e47b9047632274c?width=160",
	hasNotification = true,
	className,
	...props
}: HomeHeaderProps) {
	return (
		<div
			className={cn(
				"font-title flex items-center justify-between px-[33px] py-1 h-14",
				className,
			)}
			{...props}
		>
			<Avatar src={avatarSrc} size="md" />
			<img src={logoSrc} alt="Habitz" className="w-20 h-[26px] shrink-0" />
			<NotificationBell hasNotification={hasNotification} />
		</div>
	);
}
