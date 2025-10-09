import { Component, type ReactNode } from "react";

interface Props {
	children: ReactNode;
	fallback?:
		| ReactNode
		| ((props: {
				error: Error;
				onFallbackInteraction?: (widgetId: string, payload: string) => void;
		  }) => ReactNode);
	onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
	onFallbackInteraction?: (widgetId: string, payload: string) => void;
}

interface State {
	hasError: boolean;
	error?: Error;
}

export class RendererErrorBoundary extends Component<Props, State> {
	constructor(props: Props) {
		super(props);
		this.state = { hasError: false };
	}

	static getDerivedStateFromError(error: Error) {
		// Update state so the next render will show the fallback UI
		return { hasError: true, error };
	}

	componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
		// Log the error or send it to an error reporting service
		console.error("Widget Error Boundary caught an error:", error, errorInfo);

		// Call the optional onError callback
		this.props.onError?.(error, errorInfo);
	}

	render() {
		if (this.state.hasError && this.state.error) {
			// Render custom fallback UI if provided
			if (this.props.fallback) {
				if (typeof this.props.fallback === "function") {
					return this.props.fallback({
						error: this.state.error,
						onFallbackInteraction: this.props.onFallbackInteraction,
					});
				} else {
					return this.props.fallback;
				}
			}

			// Default fallback UI with interactive button
			return (
				<div className="p-4 border border-red-200 rounded-lg bg-red-50 text-red-800">
					<h3 className="font-semibold mb-2">Widget Error</h3>
					<p className="text-sm mb-3">
						Something went wrong while rendering this widget.
					</p>
					{this.props.onFallbackInteraction && (
						<button
							type="button"
							onClick={() =>
								this.props.onFallbackInteraction?.(
									"error-widget",
									JSON.stringify({
										action: "error_occurred",
										error_message: this.state.error?.message,
										timestamp: new Date().toISOString(),
									}),
								)
							}
							className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition-colors mb-2"
						>
							Report Error
						</button>
					)}
					{this.state.error && (
						<details className="mt-2">
							<summary className="cursor-pointer text-xs">
								Error details
							</summary>
							<pre className="mt-1 text-xs bg-red-100 p-2 rounded overflow-auto">
								{this.state.error.message}
							</pre>
						</details>
					)}
				</div>
			);
		}

		return this.props.children;
	}
}
