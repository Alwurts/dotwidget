import {
	AppHeader,
	AppHeaderIcon,
	AppHeaderSeparator,
} from "@/components/layout/app-header";
import { MessagesSquare } from "lucide-react";

export function ChatHeader() {
	return (
		<AppHeader>
			<AppHeaderIcon className="hidden md:flex">
				<MessagesSquare />
			</AppHeaderIcon>
			<AppHeaderSeparator className="hidden md:block" />
		</AppHeader>
	);
}
