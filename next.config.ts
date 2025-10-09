import type { NextConfig } from "next";
import { withPlausibleProxy } from "next-plausible";

const nextConfig: NextConfig = withPlausibleProxy({
	customDomain: "https://plausible.alwurts.com",
})({
	// Turbopack configuration (used by default in Next.js 15+)
	turbopack: {
		rules: {
			"*.widget": {
				loaders: [],
				as: "*.json",
			},
		},
	},
	// Webpack configuration (fallback for when webpack is used)
	webpack: (config) => {
		// Add rule to treat .widget files as JSON modules
		config.module.rules.push({
			test: /\.widget$/,
			type: "json",
		});
		return config;
	},
});

export default nextConfig;
