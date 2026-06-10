<?php
/**
 * Costa Frutal — Theme bootstrap
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

define( 'CF_VERSION', '2.0.0' );
define( 'CF_DIR', trailingslashit( get_template_directory() ) );
define( 'CF_URI', trailingslashit( get_template_directory_uri() ) );

/**
 * Includes
 */
require_once CF_DIR . 'inc/helper-wa.php';
require_once CF_DIR . 'inc/setup.php';
require_once CF_DIR . 'inc/enqueue.php';
require_once CF_DIR . 'inc/customizer.php';
require_once CF_DIR . 'inc/cpt-testimonial.php';
require_once CF_DIR . 'inc/data-seed.php';

if ( class_exists( 'WooCommerce' ) ) {
	require_once CF_DIR . 'inc/wc-hooks.php';
}

/**
 * WooCommerce: declarar soporte del theme.
 */
function cf_wc_setup() {
	add_theme_support(
		'woocommerce',
		array(
			'thumbnail_image_width' => 480,
			'single_image_width'    => 720,
			'product_grid'          => array(
				'default_rows'    => 2,
				'min_columns'     => 2,
				'max_columns'     => 4,
				'min_rows'        => 1,
				'max_rows'        => 8,
			),
		)
	);
}
add_action( 'after_setup_theme', 'cf_wc_setup' );
