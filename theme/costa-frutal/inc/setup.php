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
	add_theme_support( 'editor-styles' );
	add_theme_support( 'wp-block-styles' );

	// Registrar fuente Fraunces en el editor de bloques.
	add_theme_support( 'editor-font-sizes', array(
		array( 'name' => __( 'Pequeño', 'costa-frutal' ), 'size' => 14, 'slug' => 'small' ),
		array( 'name' => __( 'Mediano', 'costa-frutal' ), 'size' => 18, 'slug' => 'medium' ),
		array( 'name' => __( 'Grande', 'costa-frutal' ),  'size' => 24, 'slug' => 'large' ),
		array( 'name' => __( 'Muy grande', 'costa-frutal' ), 'size' => 32, 'slug' => 'xlarge' ),
	) );

	// Paleta de colores para el editor de bloques.
	add_theme_support( 'editor-color-palette', array(
		array( 'name' => __( 'Fondo principal', 'costa-frutal' ), 'slug' => 'primary-bg',   'color' => '#FAF7F0' ),
		array( 'name' => __( 'Fondo secundario', 'costa-frutal' ), 'slug' => 'secondary',   'color' => '#F1EADB' ),
		array( 'name' => __( 'Lima', 'costa-frutal' ),             'slug' => 'lime',        'color' => '#84CC16' ),
		array( 'name' => __( 'Mango', 'costa-frutal' ),            'slug' => 'mango',       'color' => '#F59E0B' ),
		array( 'name' => __( 'Maracuyá', 'costa-frutal' ),         'slug' => 'passion',     'color' => '#EC4899' ),
		array( 'name' => __( 'Baya', 'costa-frutal' ),             'slug' => 'berry',       'color' => '#8B5CF6' ),
		array( 'name' => __( 'Menta', 'costa-frutal' ),            'slug' => 'mint',        'color' => '#10B981' ),
		array( 'name' => __( 'Crema', 'costa-frutal' ),            'slug' => 'cream',       'color' => '#D4A574' ),
	) );

	// Gradientes para el editor de bloques.
	add_theme_support( 'editor-gradient-presets', array(
		array( 'name' => __( 'Frutal', 'costa-frutal' ),          'gradient' => 'linear-gradient(135deg, #84CC16, #F59E0B)', 'slug' => 'fruit' ),
		array( 'name' => __( 'Lima a Mango', 'costa-frutal' ),    'gradient' => 'linear-gradient(135deg, #D9F99D, #FED7AA)', 'slug' => 'lime-mango' ),
	) );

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
