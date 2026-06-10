<?php
/**
 * Enqueue de CSS y JS.
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

function cf_enqueue_assets() {
	// Google Fonts (Montserrat + Fraunces).
	wp_enqueue_style(
		'cf-fonts',
		'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700;9..144,800&display=swap',
		array(),
		null
	);

	// Theme stylesheet (con filemtime para cache busting).
	$css_path = get_template_directory() . '/style.css';
	wp_enqueue_style(
		'costa-frutal',
		CF_URI . 'style.css',
		array( 'cf-fonts' ),
		file_exists( $css_path ) ? filemtime( $css_path ) : CF_VERSION
	);

	// Editor styles.
	add_editor_style( 'editor-style.css' );

	// Scripts (con filemtime para cache busting).
	$theme_dir = get_template_directory();
	$js_files = array('nav', 'menu', 'cart', 'carousel', 'reveal');
	foreach ($js_files as $js) {
		$js_path = $theme_dir . '/assets/js/' . $js . '.js';
		wp_enqueue_script(
			'cf-' . $js,
			CF_URI . 'assets/js/' . $js . '.js',
			array(),
			file_exists( $js_path ) ? filemtime( $js_path ) : CF_VERSION,
			true
		);
	}

	// Pasar datos de productos al menú JS (para interacción con bloques WC).
	if ( class_exists( 'WooCommerce' ) ) {
		$all_products = wc_get_products( array( 'limit' => -1, 'orderby' => 'menu_order title', 'order' => 'ASC' ) );
		$product_data = array();
		foreach ( $all_products as $p ) {
			$pd = cf_get_product_data( $p );
			if ( $pd ) {
				$product_data[ $p->get_id() ] = $pd;
			}
		}
		wp_localize_script( 'cf-menu', 'CF_PRODUCTS', $product_data );
	}

	// Localize: pasar WA + textos al JS.
	wp_localize_script( 'cf-cart', 'CF_DATA', array(
		'waNumber'  => cf_wa_number(),
		'waMessage' => cf_default_wa_message(),
		'i18n'      => array(
			'added'       => __( '¡Agregado a tu pedido!', 'costa-frutal' ),
			'emptyCart'   => __( 'Tu pedido está vacío', 'costa-frutal' ),
			'emptyHint'   => __( 'Agregá productos del menú y te los enviamos por WhatsApp.', 'costa-frutal' ),
			'send'        => __( 'Enviar pedido por WhatsApp', 'costa-frutal' ),
			'note'        => __( 'Te respondemos en minutos y coordinamos entrega y pago.', 'costa-frutal' ),
			'noResults'   => __( 'No encontramos productos con', 'costa-frutal' ),
			'remove'      => __( 'Quitar', 'costa-frutal' ),
			'productsLabel' => __( 'productos', 'costa-frutal' ),
		),
	) );

	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}
add_action( 'wp_enqueue_scripts', 'cf_enqueue_assets' );

/**
 * Preconnect a Google Fonts para mejorar performance.
 */
function cf_resource_hints( $urls, $relation_type ) {
	if ( 'preconnect' === $relation_type ) {
		$urls[] = array(
			'href'        => 'https://fonts.gstatic.com',
			'crossorigin' => 'anonymous',
		);
	}
	return $urls;
}
add_filter( 'wp_resource_hints', 'cf_resource_hints', 10, 2 );

/**
 * Desactivar emoji scripts del core en el front (no los necesitamos).
 */
function cf_disable_emojis() {
	remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
	remove_action( 'wp_print_styles', 'print_emoji_styles' );
	remove_action( 'admin_print_scripts', 'print_emoji_detection_script' );
	remove_action( 'admin_print_styles', 'print_emoji_styles' );
}
add_action( 'init', 'cf_disable_emojis' );
