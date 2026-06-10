<?php
/**
 * Front page — Costa Frutal.
 *
 * Renderiza el contenido de la página estática asignada como Front Page,
 * permitiendo que el cliente edite toda la homepage con bloques nativos
 * de WordPress (Gutenberg).
 *
 * @package CostaFrutal
 */

get_header();

if ( have_posts() ) :
	while ( have_posts() ) :
		the_post();
		the_content();
	endwhile;
endif;

get_footer();
