import { createFileRoute } from "@tanstack/react-router";
import { Activity } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { BottomNav } from "@/components/BottomNav";
import { Fade } from "@/components/Fade";
import { HabitList } from "@/components/HabitList";
import { HabitListItem } from "@/components/HabitListItem";
import {
	HabitProgressIcon,
	HydrateIcon,
	RestIcon,
} from "@/components/HabitProgressIcon";
import { HomeHeader } from "@/components/HomeHeader";
import { TrendCard } from "@/components/TrendCard";

export const Route = createFileRoute("/home")({
	component: HomePage,
});

function HomePage() {
	return (
		<div className="relative w-full max-w-[390px] min-h-screen mx-auto bg-surface-primary rounded-[40px] overflow-hidden">
			<HomeHeader
				avatarSrc="https://api.builder.io/api/v1/image/assets/TEMP/avatar-placeholder"
				hasNotification={true}
				className="absolute left-0 top-[63px] w-full"
			/>

			<h1 className="absolute left-6 top-[141px] w-[217px] h-10 font-title font-bold text-[32px] leading-10 text-text-primary">
				good morning
			</h1>

			<div className="absolute left-6 top-[213px] w-[342px]">
				<TrendCard
					title="great job"
					message="last week was your best week, you can do it again!"
				/>
			</div>

			<div className="absolute left-0 top-[387px] w-full flex flex-col gap-8">
				<HabitList heading="today">
					<HabitListItem
						icon={
							<HabitProgressIcon
								progress={25}
								icon={<HydrateIcon />}
								bgColor="bg-surface-compliments-yellow-1"
								progressColor="surface-user-orange-1"
							/>
						}
						title="hydrate"
						metaContent="2/8"
						state="idle"
					/>
					<HabitListItem
						icon={
							<HabitProgressIcon
								progress={50}
								icon={<RestIcon />}
								bgColor="bg-surface-compliments-gold-1"
								progressColor="surface-user-green-2"
							/>
						}
						title="rest"
						metaContent="4/8"
						state="idle"
					/>
				</HabitList>

				<HabitList heading="completed">
					<HabitListItem
						icon={
							<HabitProgressIcon
								progress={0}
								icon={<Activity className="w-6 h-6 text-icon-primary" />}
								bgColor="bg-surface-secondary"
								progressColor="surface-user-green-2"
							/>
						}
						title="run"
						state="completed"
					/>
				</HabitList>
			</div>

			<Fade
				orientation="landscape"
				className="absolute left-0 top-[628px] w-full"
			/>

			<div className="absolute left-[55px] bottom-[40px] flex items-center justify-center">
				<BottomNav selected="home" />
			</div>
		</div>
	);
}
