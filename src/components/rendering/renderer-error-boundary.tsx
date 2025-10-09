// src/components/widget-error-boundary.tsx
import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
	children: ReactNode;
	fallback: ReactNode | ((error?: Error) => ReactNode);
}

interface State {
	hasError: boolean;
	error?: Error;
}

export class RendererErrorBoundary extends Component<Props, State> {
	public state: State = { hasError: false };

	public static getDerivedStateFromError(error: Error): State {
		return { hasError: true, error };
	}

	public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
		console.error(
			"Widget rendering error caught by boundary:",
			error,
			errorInfo,
		);
	}

	public render() {
		if (this.state.hasError) {
			return typeof this.props.fallback === "function"
				? this.props.fallback(this.state.error)
				: this.props.fallback;
		}
		return this.props.children;
	}
}
