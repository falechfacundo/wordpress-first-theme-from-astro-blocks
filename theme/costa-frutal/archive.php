<?php
/**
 * Archive genérico.
 *
 * @package CostaFrutal
 */

get_header();
?>
<section class="cf-section">
	<div class="cf-container">
		<header class="archive-header" style="margin-bottom:2rem;max-width:48rem">
			<h1 class="archive-title" style="font-family:var(--cf-font-display);font-size:clamp(1.8rem,3.5vw,2.4rem);margin:0 0 .4rem">
				<?php
				if ( is_category() )         single_cat_title();
				elseif ( is_tag() )          single_tag_title();
				elseif ( is_tax() )          single_term_title();
				elseif ( is_post_type_archive() ) post_type_archive_title();
				else                         esc_html_e( 'Archivo', 'costa-frutal' );
				?>
			</h1>
			<?php $desc = get_the_archive_description(); if ( $desc ) : ?>
				<div style="color:var(--cf-text-secondary)"><?php echo wp_kses_post( $desc ); ?></div>
			<?php endif; ?>
		</header>

		<?php if ( have_posts() ) : ?>
			<div class="cf-grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem;max-width:64rem">
				<?php while ( have_posts() ) : the_post(); ?>
					<article id="post-<?php the_ID(); ?>" <?php post_class( 'cf-card cf-card-hover' ); ?>>
						<?php if ( has_post_thumbnail() ) : ?>
							<div style="border-radius:var(--cf-radius-md);overflow:hidden;margin-bottom:1rem">
								<?php the_post_thumbnail( 'medium' ); ?>
							</div>
						<?php endif; ?>
						<h2 style="font-family:var(--cf-font-display);font-size:1.15rem;margin:0 0 .3rem">
							<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
						</h2>
						<p style="color:var(--cf-text-secondary);font-size:.9rem;margin:0 0 .6rem;line-height:1.5"><?php echo esc_html( wp_trim_words( wp_strip_all_tags( get_the_excerpt() ), 18 ) ); ?></p>
						<a href="<?php the_permalink(); ?>" class="cf-btn cf-btn--ghost cf-btn--sm"><?php esc_html_e( 'Leer más', 'costa-frutal' ); ?></a>
					</article>
				<?php endwhile; ?>
			</div>

			<?php
			the_posts_pagination( array(
				'prev_text' => '&laquo;',
				'next_text' => '&raquo;',
				'mid_size'  => 1,
			) );
			?>
		<?php else : ?>
			<p style="color:var(--cf-text-muted);max-width:48rem"><?php esc_html_e( 'No se encontraron entradas.', 'costa-frutal' ); ?></p>
		<?php endif; ?>
	</div>
</section>

<?php
get_footer();
