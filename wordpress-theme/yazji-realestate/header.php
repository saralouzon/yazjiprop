<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'bg-[#070F1E] text-white' ); ?>>
<?php wp_body_open(); ?>

<header className="site-header fixed top-0 left-0 right-0 z-50 bg-[#0A192F]/95 backdrop-blur-md py-4 border-b border-[#D4AF37]/30">
	<div className="container flex items-center justify-between mx-auto px-6">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" className="flex items-center gap-3">
			<?php if ( has_custom_logo() ) : ?>
				<?php the_custom_logo(); ?>
			<?php else : ?>
				<div className="bg-white p-1 rounded">
					<img src="<?php echo esc_url( get_template_directory_uri() . '/assets/user_logo.jpg' ); ?>" alt="Yazji Real Estate" className="h-10 object-contain" />
				</div>
			<?php endif; ?>
		</a>

		<nav className="hidden lg:flex items-center gap-6 text-sm font-semibold">
			<a href="#hero" className="hover:text-[#D4AF37]">Home</a>
			<a href="#legacy" className="hover:text-[#D4AF37]">40-Year Legacy</a>
			<a href="#management" className="hover:text-[#D4AF37]">Asset Management</a>
			<a href="#offplan" className="hover:text-[#D4AF37]">Off-Plan Advisory</a>
			<a href="#contact" className="hover:text-[#D4AF37]">Contact HQ</a>
		</nav>

		<a href="#list-property" className="btn-gold px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider text-[#0A192F] bg-gradient-to-r from-[#D4AF37] to-[#B89628]">
			List Your Property
		</a>
	</div>
</header>
