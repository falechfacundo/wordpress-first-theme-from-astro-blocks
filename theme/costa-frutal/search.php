<?php
/**
 * Search results.
 *
 * @package CostaFrutal
 */

get_header();
?>
<section class="cf-section">
	<div class="cf-container">
		<header style="margin-bottom:2rem;max-width:48rem">
			<span class="cf-eyebrow"><?php esc_html_e( 'Búsqueda', 'costa-frutal' ); ?></span>
			<h1 class="cf-section__title" style="margin:0"><?php printf( esc_html__( 'Resultados para: %s', 'costa-frutal' ), '<span style="color:var(--cf-accent-hover)">' . esc_html( get_search_query() ) . '</span>' ); ?></h1>
		</header>

		<div class="cf-grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem;max-width:64rem">
			<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
				<article id="post-<?php the_ID(); ?>" <?php post_class( 'cf-card cf-card-hover' ); ?>>
					<?php if ( has_post_thumbnail() ) : ?>
						<div style="border-radius:var(--cf-radius-md);overflow:hidden;margin-bottom:1rem"><?php the_post_thumbnail( 'medium' ); ?></div>
					<?php endif; ?>
					<h2 style="font-family:var(--cf-font-display);font-size:1.1rem;margin:0 0 .3rem"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
					<p style="color:var(--cf-text-secondary);font-size:.88rem;margin:0"><?php echo esc_html( wp_trim_words( wp_strip_all_tags( get_the_excerpt() ), 18 ) ); ?></p>
				</article>
			<?php endwhile;
				the_posts_pagination( array( 'prev_text' => '&laquo;', 'next_text' => '&raquo;', 'mid_size' => 1 ) );
			else : ?>
				<p style="grid-column:1/-1;text-align:center;color:var(--cf-text-muted)"><?php esc_html_e( 'No encontramos resultados.', 'costa-frutal' ); ?></p>
			<?php endif; ?>
		</div>
	</div>
</section>

<?php
get_footer();
