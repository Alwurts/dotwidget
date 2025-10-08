export interface Widget {
	version: string;
	name: string;
	template: string;
	jsonSchema: unknown;
	outputJsonPreview: unknown;
	encodedWidget: string;
}

export interface ParsedWidget extends Widget {
	jsx: string;
}
