import type { Widgets } from "@openai/chatkit-react";
import type { ReactNode } from "react";

function Col(props: Widgets.Col) {
	return <div>{props.children as ReactNode}</div>;
}

export { Col };
