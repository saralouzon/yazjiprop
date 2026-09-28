<footer className="site-footer bg-[#070F1E] border-t border-[#D4AF37]/30 text-gray-400 py-12">
	<div className="container mx-auto px-6 text-center space-y-4">
		<p className="text-sm font-semibold text-[#D4AF37]">Yazji Real Estate • Established 1985 in Dubai, UAE</p>
		<p className="text-xs">RERA Registered & Licensed Property Asset Governance Desk</p>
		<p className="text-xs text-gray-500">© 1985 - <?php echo date('Y'); ?> Yazji Real Estate LLC. All Rights Reserved.</p>
	</div>
</footer>

<!-- Sticky Floating Call & WhatsApp Buttons -->
<div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
	<a href="https://wa.me/971509851985" target="_blank" className="p-3 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-transform">
		WhatsApp Executive
	</a>
	<a href="tel:+97143851985" className="p-3 bg-[#D4AF37] text-[#0A192F] font-bold rounded-full shadow-2xl hover:scale-110 transition-transform">
		Call +971 4 385 1985
	</a>
</div>

<?php wp_footer(); ?>
</body>
</html>
