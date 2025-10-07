import type { Widgets } from "@openai/chatkit-react";

function DatePicker(props: Widgets.DatePicker) {
	return (
		<input
			type="date"
			name={props.name}
			placeholder={props.placeholder}
			defaultValue={props.defaultValue}
			min={props.min}
			max={props.max}
			disabled={props.disabled}
		/>
	);
}

export { DatePicker };
