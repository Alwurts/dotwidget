declare module "*.widget" {
	interface Widget {
		version: string;
		name: string;
		template: string;
		jsonSchema: unknown;
		outputJsonPreview: unknown;
		encodedWidget: string;
	}

	const value: Widget;
	export default value;
}
