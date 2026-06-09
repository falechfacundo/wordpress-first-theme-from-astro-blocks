<?php
/**
 * Plantilla genérica de página.
 *
 * @package CostaFrutal
 */

get_header();
?>

<section class="cf-section">
	<div class="cf-container">
		<?php while ( have_posts() ) : the_post(); ?>
			<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
				<header class="entry-header" style="margin-bottom:1.5rem">
					<h1 class="entry-title" style="font-family:var(--cf-font-display);font-size:clamp(1.8rem,3.5vw,2.4rem);margin:0"><?php the_title(); ?></h1>
				</header>
				<div class="entry-content" style="color:var(--cf-text-secondary);line-height:1.7;max-width:48rem">
					<?php
					the_content();
					wp_link_pages( array(
						'before' => '<div class="page-links">' . esc_html__( 'Páginas:', 'costa-frutal' ),
						'after'  => '</div>',
					) );
					?>
				</div>
			</article>

			<?php if ( comments_open() || get_comments_number() ) comments_template(); ?>
		<?php endwhile; ?>
	</div>
</section>

<?php
get_footer();
