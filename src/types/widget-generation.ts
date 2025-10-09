import { z } from "zod";

export const widgetGenerationSchema = z
	.object({
		defaultState: z
			.record(z.string(), z.unknown())
			.describe(
				"A JSON object representing the default state needed to render the JSX. Only include this if the JSX uses dynamic data from props.",
			),
		jsx: z
			.string()
			.describe(
				"The generated JSX code for the React component. This should only include components from the provided library. Do not include any imports.",
			),
	})
	.describe(
		"When generating this, IMPORTANTLY first generate the defaultState, then the jsx",
	);
