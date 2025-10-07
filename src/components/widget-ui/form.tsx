import type { Widgets } from "@openai/chatkit-react";
import type { ReactNode } from "react";

function Form(props: Widgets.Form) {
	return <form>{props.children as ReactNode}</form>;
}

export { Form };
