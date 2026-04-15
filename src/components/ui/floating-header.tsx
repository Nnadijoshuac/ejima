'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function FloatingHeader() {
	return (
		<header
			className={cn(
				'w-full rounded-2xl border border-black/[0.07] shadow-md',
				'bg-white/90 supports-[backdrop-filter]:bg-white/80 backdrop-blur-xl',
			)}
		>
		<div className="flex h-[64px] items-center justify-between px-8">
				{/* Logo + wordmark */}
				<div className="flex shrink-0 items-center gap-3" style={{ marginLeft: '30px' }}>
					<Image
						src="/ejima_logo_1.png"
						alt="Ejima Logo"
						width={24}
						height={24}
						className="size-6 object-contain"
					/>
					<span className="text-[15px] font-bold leading-none tracking-tight text-black">
						Ejima
					</span>
				</div>

				{/* CTA button */}
				<Button
					size="sm"
					className="h-9 shrink-0 px-5 text-[13px] font-semibold bg-transparent text-black hover:bg-black/[0.04]"
					style={{ marginRight: '30px', border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: '10px', minWidth: '110px' }}
				>
					Join Waitlist
				</Button>
			</div>
		</header>
	);
}
