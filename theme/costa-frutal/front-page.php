<?php
/**
 * Front page (one-page) — Costa Frutal.
 *
 * @package CostaFrutal
 */

get_header();
?>

<?php get_template_part( 'template-parts/section', 'hero' ); ?>

<?php get_template_part( 'template-parts/section', 'beneficios' ); ?>

<?php get_template_part( 'template-parts/section', 'menu' ); ?>

<?php get_template_part( 'template-parts/section', 'how' ); ?>

<?php get_template_part( 'template-parts/section', 'testimonios' ); ?>

<?php get_template_part( 'template-parts/section', 'instagram' ); ?>

<?php get_template_part( 'template-parts/section', 'cta' ); ?>

<?php
get_footer();
