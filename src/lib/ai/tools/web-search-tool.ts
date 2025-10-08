import { tool, type UIMessageStreamWriter } from "ai";
import { z } from "zod";

const webSearchInputSchema = z.object({
	query: z.string().describe("The search query"),
});

const webSearchOutputSchema = z
	.object({
		success: z.literal(true),
		sources: z.array(
			z.object({
				url: z.string(),
				title: z.string(),
				description: z.string().optional(),
				icon: z.string().optional(),
			}),
		),
	})
	.or(
		z.object({
			success: z.literal(false),
			error: z.string(),
		}),
	);

export type WebSearchOutput = z.infer<typeof webSearchOutputSchema>;

export const webSearchTool = (dataStream: UIMessageStreamWriter) =>
	tool({
		description:
			"Use this tool when the user asks you to search for any kind of information or requires more information about a topic",
		inputSchema: webSearchInputSchema,
		outputSchema: webSearchOutputSchema,
		execute: async ({ query }): Promise<WebSearchOutput> => {
			try {
				dataStream.write({
					type: "data-query",
					data: {
						query,
					},
				});

				dataStream.write({
					type: "source-url",
					sourceId: crypto.randomUUID(),
					url: "https://test.com",
					title: "test",
				});

				dataStream.write({
					type: "source-document",
					sourceId: crypto.randomUUID(),
					filename: "test",
					mediaType: "text/html",
					title: "test",
				});

				const mockdata: {
					title: string;
					url: string;
					description: string;
					extra_snippets: string[];
				}[] = [
					{
						title: "test",
						url: "https://test.com",
						description: "test",
						extra_snippets: ["test"],
					},
				];

				const results = mockdata;

				// Step 3: Process results into structured format
				const processedResults = results.map(
					(r: {
						title: string;
						url: string;
						description: string;
						extra_snippets: string[];
					}) => {
						const content = [r.description, ...(r.extra_snippets || [])].join(
							"\n",
						);
						return {
							type: "url",
							url: r.url,
							title: r.title,
							content,
						};
					},
				);

				// Step 5: Return the structured results
				return { success: true, sources: processedResults };
			} catch (error) {
				const errorMessage =
					error instanceof Error ? error.message : String(error);

				return { success: false, error: errorMessage };
			}
		},
	});
