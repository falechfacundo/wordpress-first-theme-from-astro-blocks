<?php
/**
 * WooCommerce hooks: ocultar precios, customizar cart, etc.
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

/**
 * Vaciar el precio HTML.
 */
function cf_wc_empty_price( $price, $product = null ) {
	return '';
}
add_filter( 'woocommerce_get_price_html', 'cf_wc_empty_price', 10, 2 );
add_filter( 'woocommerce_cart_item_price', 'cf_wc_empty_price', 10, 2 );
add_filter( 'woocommerce_cart_subtotal', 'cf_wc_empty_price', 10, 2 );
add_filter( 'woocommerce_cart_total', 'cf_wc_empty_price', 10, 2 );

/**
 * Quitar tabs y meta del single product.
 */
function cf_wc_remove_single_elements() {
	remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_price', 10 );
	remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_add_to_cart', 30 );
	remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_meta', 40 );
	remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_sharing', 50 );
	remove_action( 'woocommerce_after_single_product_summary', 'woocommerce_output_product_data_tabs', 10 );
	remove_action( 'woocommerce_after_single_product_summary', 'woocommerce_upsell_display', 15 );
	remove_action( 'woocommerce_after_single_product_summary', 'woocommerce_output_related_products', 20 );
	remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );
}
add_action( 'wp', 'cf_wc_remove_single_elements' );

/**
 * Quitar el botón "Añadir al carrito" de los loops.
 */
function cf_wc_remove_loop_add_to_cart() {
	remove_action( 'woocommerce_after_shop_loop_item', 'woocommerce_template_loop_add_to_cart', 10 );
}
add_action( 'init', 'cf_wc_remove_loop_add_to_cart' );

/**
 * Vaciar y deshabilitar el cart/checkout reales de WC.
 */
function cf_wc_disable_cart() {
	// Si el cliente llega al cart, redirigir a home.
	if ( is_cart() ) {
		wp_safe_redirect( home_url( '/?cart_disabled=1' ) );
		exit;
	}
	if ( is_checkout() ) {
		wp_safe_redirect( home_url( '/?cart_disabled=1' ) );
		exit;
	}
}
add_action( 'template_redirect', 'cf_wc_disable_cart' );

/**
 * Quitar el menú de WC del admin (no estamos vendiendo por WC).
 */
function cf_wc_admin_menu() {
	remove_menu_page( 'woocommerce' );
	remove_submenu_page( 'woocommerce', 'wc-admin' );
}
add_action( 'admin_menu', 'cf_wc_admin_menu', 99 );

/**
 * Helper: obtener datos de un producto para el card.
 */
function cf_get_product_data( $product ) {
	if ( ! $product instanceof WC_Product ) {
		return null;
	}
	$emoji = (string) get_post_meta( $product->get_id(), '_cf_emoji', true );
	$tone  = (string) get_post_meta( $product->get_id(), '_cf_tone', true );
	if ( ! in_array( $tone, array( 'lime', 'mango', 'passion', 'berry', 'mint', 'cream' ), true ) ) {
		$tone = 'lime';
	}
	$has_sweetener = (bool) get_post_meta( $product->get_id(), '_cf_has_sweetener', true );
	$tags = (string) get_post_meta( $product->get_id(), '_cf_tags', true );
	$tags_arr = array_filter( array_map( 'trim', explode( ',', $tags ) ) );

	// Tamaños desde taxonomía attribute.
	$size_terms = wc_get_product_terms( $product->get_id(), 'pa_tamano', array( 'fields' => 'all' ) );
	$sizes = array();
	foreach ( $size_terms as $term ) {
		$sizes[] = array(
			'key'  => $term->slug,
			'label'=> $term->name,
		);
	}

	// Endulzantes.
	$sweetener_terms = wc_get_product_terms( $product->get_id(), 'pa_endulzante', array( 'fields' => 'all' ) );
	$sweeteners = array();
	foreach ( $sweetener_terms as $term ) {
		$sweeteners[] = array(
			'key'  => $term->slug,
			'label'=> $term->name,
		);
	}

	// Categoría WC principal.
	$cat_terms = get_the_terms( $product->get_id(), 'product_cat' );
	$has_cat   = $cat_terms && ! is_wp_error( $cat_terms ) && ! empty( $cat_terms );
	$cat_term  = $has_cat ? $cat_terms[0] : null;
	$cat_key   = $cat_term ? $cat_term->slug : 'otros';
	$cat_label = $cat_term ? $cat_term->name : '';
	$cat_emoji = $cat_term ? (string) get_term_meta( $cat_term->term_id, 'cf_emoji', true ) : '';

	return array(
		'id'             => $product->get_id(),
		'name'           => $product->get_name(),
		'description'    => $product->get_short_description() ?: wp_strip_all_tags( $product->get_description() ),
		'emoji'          => $emoji ?: '🥤',
		'tone'           => $tone,
		'image'          => wp_get_attachment_image_url( $product->get_image_id(), 'cf-product' ),
		'category'       => $cat_key,
		'category_label' => $cat_label,
		'category_emoji' => $cat_emoji,
		'sizes'          => $sizes,
		'sweeteners'     => $sweeteners,
		'has_sweetener'  => $has_sweetener || ! empty( $sweeteners ),
		'tags'           => $tags_arr,
	);
}
