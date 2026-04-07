'use client';
import React from 'react';
import { cn } from '@/src/utils/cn';
import { ZoomParallax } from "@/src/components/ui/zoom-parallax";

export default function GallerySection() {
	const images = [
		{
			src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1280&h=720&fit=crop&q=80',
			alt: 'Minimalist villa in a serene landscape',
		},
		{
			src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1280&h=720&fit=crop&q=80',
			alt: 'Modern mansion with seamless nature integration',
		},
		{
			src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1280&h=720&fit=crop&q=80',
			alt: 'Clean minimalist interior with panoramic views',
		},
		{
			src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1280&h=720&fit=crop&q=80',
			alt: 'Sophisticated architectural model and detailing',
		},
		{
			src: 'https://images.unsplash.com/photo-1464146072230-91cabc968266?w=1280&h=720&fit=crop&q=80',
			alt: 'Minimalist forest retreat with modern design',
		},
		{
			src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1280&h=720&fit=crop&q=80',
			alt: 'Modern luxury residence with clean lines',
		},
		{
			src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1280&h=720&fit=crop&q=80',
			alt: 'Minimalist workspace with architectural precision',
		},
	];

	return (
		<section className="min-h-screen w-full bg-[#0a2530] text-white font-outfit">
			<div className="relative flex h-[20vh] flex-col items-center justify-center px-4">
				{/* Radial spotlight */}
				<div
					aria-hidden="true"
					className={cn(
						'pointer-events-none absolute -top-1/2 left-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 rounded-full',
						'bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_60%)]',
						'blur-[40px]',
					)}
				/>
			</div>
			<ZoomParallax images={images} />
			<div className="h-[20vh]"/>
		</section>
	);
}
