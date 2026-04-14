import type { ReactNode } from 'react';
import CursorBackground from '@/components/CursorBackground';

type PageShellProps = {
	children: ReactNode;
	className?: string;
	innerClassName?: string;
	showCursor?: boolean;
};

export default function PageShell({
	children,
	className = '',
	innerClassName = '',
	showCursor = true,
}: PageShellProps) {
	return (
		<main className={`relative isolate min-h-[calc(100vh-44px)] overflow-hidden bg-blue-600 pb-24 md:pb-32 ${className}`}>
			{showCursor ? <CursorBackground /> : null}
			<div className={`relative z-10 ${innerClassName}`}>{children}</div>
		</main>
	);
}