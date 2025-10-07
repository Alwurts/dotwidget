import type { Widgets } from "@openai/chatkit-react";
import type { ReactNode } from "react";

function Row(props: Widgets.Row) {
	return <div>{props.children as ReactNode}</div>;
}

export { Row };
