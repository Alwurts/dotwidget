declare module "*.widget" {
	const value: import("./widget-types").Widget;
	export default value;
}
