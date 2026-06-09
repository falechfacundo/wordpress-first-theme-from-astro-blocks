<?php
/**
 * Fallback index.
 *
 * @package CostaFrutal
 */

get_header();
?>
<section class="cf-section">
	<div class="cf-container">
		<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
			<article id="post-<?php the_ID(); ?>" <?php post_class( 'cf-card' ); ?> style="margin-bottom:1rem;max-width:48rem">
				<h2 style="font-family:var(--cf-font-display);font-size:1.4rem;margin:0 0 .4rem">
					<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
				</h2>
				<p style="color:var(--cf-text-secondary);font-size:.95rem;margin:0 0 .6rem;line-height:1.6"><?php echo esc_html( wp_trim_words( wp_strip_all_tags( get_the_excerpt() ), 32 ) ); ?></p>
				<a href="<?php the_permalink(); ?>" class="cf-btn cf-btn--ghost cf-btn--sm"><?php esc_html_e( 'Leer más', 'costa-frutal' ); ?></a>
			</article>
		<?php endwhile;
			the_posts_pagination( array( 'prev_text' => '&laquo;', 'next_text' => '&raquo;', 'mid_size' => 1 ) );
		else : ?>
			<p style="max-width:48rem;color:var(--cf-text-muted)"><?php esc_html_e( 'No hay contenido todavía.', 'costa-frutal' ); ?></p>
		<?php endif; ?>
	</div>
</section>

<?php
get_footer();
