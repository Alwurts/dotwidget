import { MessagesSquare } from "lucide-react";
import {
	AppHeader,
	AppHeaderIcon,
	AppHeaderTitle,
} from "@/components/layout/app-header";

export function ChatHeader() {
	return (
		<AppHeader>
			<AppHeaderIcon>
				<MessagesSquare />
			</AppHeaderIcon>
			<AppHeaderTitle>Chat</AppHeaderTitle>
		</AppHeader>
	);
}
