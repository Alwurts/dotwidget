"use client";

import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface EditableTitleProps {
	title: string;
	onSave: (newTitle: string) => void;
	className?: string;
}

export function EditableTitle({
	title,
	onSave,
	className,
}: EditableTitleProps) {
	const [isEditing, setIsEditing] = useState(false);
	const [editValue, setEditValue] = useState(title);
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (isEditing && inputRef.current) {
			inputRef.current.focus();
			inputRef.current.select();
		}
	}, [isEditing]);

	useEffect(() => {
		setEditValue(title);
	}, [title]);

	const handleStartEdit = () => {
		setIsEditing(true);
	};

	const handleCancel = () => {
		setEditValue(title);
		setIsEditing(false);
	};

	const handleSave = () => {
		if (editValue.trim() && editValue.trim() !== title) {
			onSave(editValue.trim());
		}
		setIsEditing(false);
	};

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") {
			handleSave();
		} else if (e.key === "Escape") {
			handleCancel();
		}
	};

	if (isEditing) {
		return (
			<div className="flex items-center gap-2">
				<Input
					ref={inputRef}
					value={editValue}
					onChange={(e) => setEditValue(e.target.value)}
					onKeyDown={handleKeyDown}
					className="h-8 text-base font-medium"
					placeholder="Widget name"
				/>
				<Button
					variant="ghost"
					size="sm"
					onClick={handleSave}
					className="h-8 w-8 p-0"
				>
					<Check className="h-4 w-4" />
				</Button>
				<Button
					variant="ghost"
					size="sm"
					onClick={handleCancel}
					className="h-8 w-8 p-0"
				>
					<X className="h-4 w-4" />
				</Button>
			</div>
		);
	}

	return (
		<button
			type="button"
			className={cn(
				"text-base font-medium cursor-pointer hover:text-primary bg-transparent border-none p-0",
				className,
			)}
			onClick={handleStartEdit}
			title="Click to edit widget name"
		>
			{title}
		</button>
	);
}
