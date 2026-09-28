<?php
/**
 * Template Name: Front Page Template
 * Description: Yazji Real Estate Ultra-Luxury Corporate Portal Page
 *
 * @package YazjiRealEstate
 */

get_header(); ?>

<main id="primary" className="site-main">

	<!-- Hero Section -->
	<section id="hero" className="relative min-h-screen flex items-center justify-center text-center px-6 pt-32 pb-20 bg-[#0A192F]">
		<div className="max-w-4xl mx-auto space-y-6">
			<span className="inline-block px-4 py-1.5 rounded-full bg-[#121212] border border-[#D4AF37] text-xs font-bold text-[#D4AF37] uppercase">
				Established 1985 • Dubai, UAE
			</span>
			<h1 className="text-4xl md:text-6xl font-extrabold text-white font-serif">
				Yazji Real Estate — <br/>
				<span className="text-[#D4AF37]">Trusted Property & Asset Management</span> <br/>
				Since 1985
			</h1>
			<p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
				Empowering property owners, landlords, and investors across Dubai with hands-free Ejari legal compliance, 24/7 maintenance, and high yield asset optimization.
			</p>
			<div className="pt-4 flex flex-wrap justify-center gap-4">
				<a href="#list-property" className="btn-gold px-8 py-4 bg-[#D4AF37] text-[#0A192F] font-bold rounded uppercase tracking-wider">
					List Your Property With Us
				</a>
			</div>
		</div>
	</section>

	<!-- Our 40-Year Legacy -->
	<section id="legacy" className="py-20 bg-[#070F1E] border-t border-b border-[#D4AF37]/20 px-6">
		<div className="max-w-5xl mx-auto text-center space-y-8">
			<h2 className="text-3xl font-extrabold text-white">Our 40-Year Investment Legacy</h2>
			<p className="text-gray-300 max-w-3xl mx-auto">
				Founded in 1985, Yazji Real Estate has built an unmatched reputation across Dubai and regional GCC markets, managing over $2.5 Billion in ultra-luxury real estate assets.
			</p>
		</div>
	</section>

</main>

<?php get_footer(); ?>
