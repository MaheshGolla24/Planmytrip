'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function CursorBackground() {
	const rawX = useMotionValue(0);
	const rawY = useMotionValue(0);
	const x = useSpring(rawX, {
		stiffness: 90,
		damping: 18,
		mass: 0.35,
	});
	const y = useSpring(rawY, {
		stiffness: 90,
		damping: 18,
		mass: 0.35,
	});
	const [active, setActive] = useState(false);

	useEffect(() => {
		const updatePointer = (event: PointerEvent) => {
			rawX.set(event.clientX);
			rawY.set(event.clientY);
			setActive(true);
		};

		const hidePointer = () => setActive(false);

		window.addEventListener('pointermove', updatePointer);
		window.addEventListener('blur', hidePointer);

		return () => {
			window.removeEventListener('pointermove', updatePointer);
			window.removeEventListener('blur', hidePointer);
		};
	}, [rawX, rawY]);

	return (
		<div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
			<div className="cursor-grid" />
			<div className="cursor-haze cursor-haze-left" />
			<div className="cursor-haze cursor-haze-right" />
			<motion.div
				className="cursor-orb"
				style={{
					left: x,
					top: y,
					opacity: active ? 1 : 0,
				}}
			/>
		</div>
	);
}