declare module "*.widget" {
	const value: import("./widget-engine").WidgetFile;
	export default value;
}
