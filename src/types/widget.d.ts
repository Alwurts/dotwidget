declare module "*.widget" {
	interface Widget {
		version: string;
		name: string;
		template: string;
		jsonSchema: {
			$schema: string;
			$id: string;
			type: string;
			properties: Record<string, unknown>;
			required?: string[];
			additionalProperties?: boolean;
		};
		outputJsonPreview: Record<string, unknown>;
		encodedWidget: string;
	}

	const value: Widget;
	export default value;
}

