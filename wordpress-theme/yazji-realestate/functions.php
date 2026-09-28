<?php
/**
 * Yazji Real Estate Theme Functions
 *
 * @package YazjiRealEstate
 * @version 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

function yazji_realestate_setup() {
	// Add default title tag support
	add_theme_support( 'title-tag' );

	// Add custom logo support
	add_theme_support( 'custom-logo', array(
		'height'      => 80,
		'width'       => 240,
		'flex-height' => true,
		'flex-width'  => true,
	) );

	// Add HTML5 support
	add_theme_support( 'html5', array(
		'search-form',
		'comment-form',
		'comment-list',
		'gallery',
		'caption',
		'style',
		'script',
	) );

	// Register Navigation Menus
	register_nav_menus( array(
		'primary' => __( 'Primary Header Menu', 'yazji-realestate' ),
		'footer'  => __( 'Footer Quick Links', 'yazji-realestate' ),
	) );
}
add_action( 'after_setup_theme', 'yazji_realestate_setup' );

function yazji_realestate_enqueue_scripts() {
	// Enqueue Google Fonts (Cinzel, Playfair Display, Plus Jakarta Sans)
	wp_enqueue_style( 'yazji-fonts', 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap', array(), null );

	// Enqueue Main Theme Stylesheet
	wp_enqueue_style( 'yazji-main-style', get_stylesheet_uri(), array(), '1.0.0' );
}
add_action( 'wp_enqueue_scripts', 'yazji_realestate_enqueue_scripts' );
