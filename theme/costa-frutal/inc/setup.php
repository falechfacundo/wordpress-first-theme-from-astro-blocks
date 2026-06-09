<?php
/**
 * Theme setup: add_theme_support, menús, image sizes, locale.
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

function cf_setup() {
	load_theme_textdomain( 'costa-frutal', CF_DIR . 'languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'woocommerce' );
	add_theme_support( 'custom-logo', array(
		'height'      => 60,
		'width'       => 200,
		'flex-height' => true,
		'flex-width'  => true,
	) );
	add_theme_support( 'html5', array(
		'search-form',
		'comment-form',
		'comment-list',
		'gallery',
		'caption',
		'style',
		'script',
	) );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'customize-selective-refresh-widgets' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );

	add_image_size( 'cf-product', 480, 480, true );
	add_image_size( 'cf-ig', 360, 360, true );

	register_nav_menus( array(
		'primary' => __( 'Menú principal', 'costa-frutal' ),
		'footer'  => __( 'Menú del footer', 'costa-frutal' ),
	) );
}
add_action( 'after_setup_theme', 'cf_setup' );

/**
 * Content width.
 */
function cf_content_width() {
	$GLOBALS['content_width'] = 1200;
}
add_action( 'after_setup_theme', 'cf_content_width', 0 );

/**
 * Widgets areas.
 */
function cf_widgets_init() {
	register_sidebar( array(
		'name'          => __( 'Footer 1', 'costa-frutal' ),
		'id'            => 'footer-1',
		'before_widget' => '<div id="%1$s" class="cf-footer__widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h4 class="cf-footer__col-title">',
		'after_title'   => '</h4>',
	) );
	register_sidebar( array(
		'name'          => __( 'Footer 2', 'costa-frutal' ),
		'id'            => 'footer-2',
		'before_widget' => '<div id="%1$s" class="cf-footer__widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h4 class="cf-footer__col-title">',
		'after_title'   => '</h4>',
	) );
	register_sidebar( array(
		'name'          => __( 'Sidebar', 'costa-frutal' ),
		'id'            => 'sidebar-1',
		'before_widget' => '<div id="%1$s" class="widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h3 class="widget-title">',
		'after_title'   => '</h3>',
	) );
}
add_action( 'widgets_init', 'cf_widgets_init' );
