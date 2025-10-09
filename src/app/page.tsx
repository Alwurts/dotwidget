import { EditorManagerPage, EditorPage } from "@/components/editor/editor-page";

interface HomePageProps {
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: HomePageProps) {
	const params = await searchParams;
	const widgetId = typeof params.widget === "string" ? params.widget : null;

	if (widgetId) {
		return <EditorPage widgetId={widgetId} />;
	}

	return <EditorManagerPage />;
}
