"use client";

import { Skeleton } from "@/components/ui/skeleton";

interface EditorSkeletonProps {
	animated?: boolean;
}

export function EditorSkeleton({ animated = true }: EditorSkeletonProps) {
	const skeletonClass = animated ? "" : "animate-none";

	return (
		<main className="h-screen overflow-hidden bg-muted/20">
			{/* Header skeleton */}
			<div className="h-12 border-b bg-background/50 flex items-center px-4 gap-4">
				<Skeleton className={`h-6 w-24 ${skeletonClass}`} />
				<div className="flex-1" />
				<Skeleton className={`h-8 w-16 ${skeletonClass}`} />
				<Skeleton className={`h-8 w-16 ${skeletonClass}`} />
				<Skeleton className={`h-8 w-16 ${skeletonClass}`} />
			</div>

			{/* Main editor area skeleton */}
			<div className="flex h-[calc(100vh-3rem)]">
				{/* Code panel skeleton */}
				<div className="w-1/3 border-r bg-background/30 flex flex-col">
					{/* Code panel header */}
					<div className="h-12 border-b flex items-center px-4 gap-2">
						<Skeleton className={`h-5 w-5 ${skeletonClass}`} />
						<Skeleton className={`h-4 w-16 ${skeletonClass}`} />
					</div>

					{/* Code editor area */}
					<div className="flex-1 p-4 space-y-4">
						{/* JSX section */}
						<div className="space-y-2">
							<Skeleton className={`h-4 w-24 ${skeletonClass}`} />
							<Skeleton className={`h-64 w-full ${skeletonClass}`} />
						</div>

						{/* JSON section */}
						<div className="space-y-2">
							<Skeleton className={`h-4 w-32 ${skeletonClass}`} />
							<Skeleton className={`h-32 w-full ${skeletonClass}`} />
						</div>
					</div>
				</div>

				{/* Preview panel skeleton */}
				<div className="w-1/2 bg-muted/30 flex flex-col">
					{/* Preview header */}
					<div className="h-12 border-b flex items-center px-4 gap-2">
						<Skeleton className={`h-5 w-5 ${skeletonClass}`} />
						<Skeleton className={`h-4 w-16 ${skeletonClass}`} />
						<div className="flex-1" />
						<Skeleton className={`h-8 w-6 ${skeletonClass}`} />
						<Skeleton className={`h-8 w-6 ${skeletonClass}`} />
						<Skeleton className={`h-8 w-6 ${skeletonClass}`} />
					</div>

					{/* Preview area */}
					<div className="flex-1 p-4">
						<div className="h-full bg-background/50 rounded-lg flex items-center justify-center">
							<div className="text-center space-y-2">
								<Skeleton
									className={`h-12 w-12 rounded-full mx-auto ${skeletonClass}`}
								/>
								<Skeleton className={`h-4 w-32 mx-auto ${skeletonClass}`} />
								<Skeleton className={`h-3 w-48 mx-auto ${skeletonClass}`} />
							</div>
						</div>
					</div>
				</div>

				{/* Chat panel skeleton */}
				<div className="w-1/6 border-l bg-background/30 flex flex-col">
					{/* Chat header */}
					<div className="h-12 border-b flex items-center px-4 gap-2">
						<Skeleton className={`h-5 w-5 ${skeletonClass}`} />
						<Skeleton className={`h-4 w-12 ${skeletonClass}`} />
					</div>

					{/* Chat area */}
					<div className="flex-1 p-4 space-y-3">
						<Skeleton className={`h-16 w-full ${skeletonClass}`} />
						<Skeleton className={`h-12 w-3/4 ml-auto ${skeletonClass}`} />
						<Skeleton className={`h-20 w-full ${skeletonClass}`} />
						<Skeleton className={`h-14 w-4/5 ml-auto ${skeletonClass}`} />
					</div>

					{/* Chat input */}
					<div className="p-4 border-t">
						<Skeleton className={`h-10 w-full ${skeletonClass}`} />
					</div>
				</div>
			</div>
		</main>
	);
}
