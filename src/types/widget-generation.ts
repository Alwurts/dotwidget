import { z } from "zod";

export const widgetGenerationSchema = z
	.object({
		instructions: z
			.string()
			.optional()
			.describe(
				"A brief role-playing scenario description (2-3 sentences) that tells the testing agent how to simulate realistic data and interactions. Only include if instructions are missing or need to be updated.",
			),
		defaultState: z
			.record(z.string(), z.unknown())
			.optional()
			.describe(
				"A JSON object representing the default state needed to render the JSX. Only include if the JSX uses dynamic data and the defaultState is missing or needs to be updated.",
			),
		jsx: z
			.string()
			.describe(
				"The generated JSX code for the React component. This should only include components from the provided library. Do not include any imports.",
			),
	})
	.describe(
		"Generate only the fields that need to be updated. If existing instructions/defaultState are fine, omit them. Always include jsx for UI changes.",
	);
