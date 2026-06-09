<?php
/**
 * Helpers: WhatsApp, sanitización, etc.
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

/**
 * Devuelve el número de WhatsApp saneado (sólo dígitos, sin +).
 */
function cf_wa_number() {
	$raw = (string) get_theme_mod( 'cf_whatsapp_number', '59899778899' );
	return preg_replace( '/\D+/', '', $raw );
}

/**
 * Construye un link wa.me con mensaje pre-cargado.
 */
function cf_wa_link( $message = '' ) {
	$num = cf_wa_number();
	if ( '' === $num ) {
		return '#';
	}
	$msg = $message ? '?text=' . rawurlencode( $message ) : '';
	return 'https://wa.me/' . $num . $msg;
}

/**
 * Sanitize color hex.
 */
function cf_sanitize_hex( $value ) {
	$value = trim( (string) $value );
	if ( '' === $value ) {
		return '';
	}
	if ( preg_match( '/^#([A-Fa-f0-9]{3}){1,2}$/', $value ) ) {
		return $value;
	}
	return '';
}

/**
 * Mensaje default para iniciar el pedido.
 */
function cf_default_wa_message() {
	$msg = (string) get_theme_mod( 'cf_whatsapp_default_msg', 'Hola Costa Frutal, quiero hacer un pedido:' );
	return $msg;
}

/**
 * Devuelve el path a assets/.
 */
function cf_asset( $relative ) {
	return CF_URI . 'assets/' . ltrim( $relative, '/' );
}
