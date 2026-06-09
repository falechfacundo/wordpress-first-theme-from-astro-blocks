<?php
/**
 * Header.
 *
 * @package CostaFrutal
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<link rel="icon" type="image/svg+xml" href="<?php echo esc_url( CF_URI . 'assets/img/favicon.svg' ); ?>">
	<link rel="icon" type="image/x-icon" href="<?php echo esc_url( CF_URI . 'assets/img/favicon.ico' ); ?>">

	<meta property="og:title" content="<?php echo esc_attr( wp_get_document_title() ); ?>">
	<meta property="og:description" content="<?php echo esc_attr( get_theme_mod( 'cf_short_description', get_bloginfo( 'description' ) ) ); ?>">
	<meta property="og:type" content="website">
	<meta property="og:url" content="<?php echo esc_url( home_url( '/' ) ); ?>">

	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<a class="screen-reader-text" href="#cf-main"><?php esc_html_e( 'Saltar al contenido', 'costa-frutal' ); ?></a>

<?php get_template_part( 'template-parts/nav' ); ?>

<main id="cf-main" class="cf-site-main">
