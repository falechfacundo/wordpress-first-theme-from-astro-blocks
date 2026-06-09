<?php
/**
 * Section: Testimonios (CPT testimonio).
 *
 * @package CostaFrutal
 */

$testimonials = new WP_Query( array(
	'post_type'      => 'testimonio',
	'posts_per_page' => 12,
	'orderby'        => 'menu_order date',
	'order'          => 'ASC',
	'no_found_rows'  => true,
) );
?>
<section id="testimonios" class="cf-section cf-testimonials cf-reveal" aria-labelledby="cf-testimonios-title">
	<div class="cf-container">
		<div class="cf-section__head">
			<span class="cf-eyebrow"><?php esc_html_e( 'Testimonios', 'costa-frutal' ); ?></span>
			<h2 id="cf-testimonios-title" class="cf-section__title"><?php esc_html_e( 'Lo que dicen', 'costa-frutal' ); ?> <span class="cf-text-gradient-fresh"><?php esc_html_e( 'nuestros clientes', 'costa-frutal' ); ?></span></h2>
		</div>

		<?php if ( $testimonials->have_posts() ) : ?>
			<div class="cf-carousel js-carousel">
				<div class="cf-carousel__track js-carousel-track" role="list">
					<?php while ( $testimonials->have_posts() ) : $testimonials->the_post();
						$pid      = get_the_ID();
						$rating   = (int) get_post_meta( $pid, '_cf_rating', true );
						$location = (string) get_post_meta( $pid, '_cf_location', true );
						$avatar   = (string) get_post_meta( $pid, '_cf_avatar', true );
						$has_thumb = has_post_thumbnail();
						if ( $rating < 1 ) { $rating = 5; }
					?>
						<article class="cf-carousel__slide js-carousel-slide" role="listitem">
							<svg class="cf-testimonial__quote" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4V7zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7z"/>
							</svg>
							<div class="cf-testimonial__stars" aria-label="<?php echo esc_attr( $rating ); ?> <?php esc_attr_e( 'estrellas', 'costa-frutal' ); ?>">
								<?php for ( $i = 0; $i < $rating; $i++ ) : ?>
									<svg viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="1" aria-hidden="true"><polygon points="12 2 15.1 8.6 22 9.3 16.7 14 18.2 21 12 17.3 5.8 21 7.3 14 2 9.3 8.9 8.6"/></svg>
								<?php endfor; ?>
							</div>
							<p class="cf-testimonial__text">“<?php echo esc_html( wp_strip_all_tags( get_the_content() ) ); ?>”</p>
							<div class="cf-testimonial__author">
								<?php if ( $has_thumb ) : ?>
									<div class="cf-testimonial__avatar"><?php the_post_thumbnail( 'thumbnail', array( 'style' => 'width:100%;height:100%;object-fit:cover;border-radius:999px' ) ); ?></div>
								<?php else : ?>
									<div class="cf-testimonial__avatar"><?php echo esc_html( $avatar ?: '🍊' ); ?></div>
								<?php endif; ?>
								<div>
									<div class="cf-testimonial__name"><?php the_title(); ?></div>
									<?php if ( $location ) : ?>
										<p class="cf-testimonial__loc"><?php echo esc_html( $location ); ?></p>
									<?php endif; ?>
								</div>
							</div>
						</article>
					<?php endwhile; wp_reset_postdata(); ?>
				</div>

				<div class="cf-carousel__controls">
					<button class="cf-carousel__nav js-carousel-prev" aria-label="<?php esc_attr_e( 'Anterior', 'costa-frutal' ); ?>" type="button">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
					</button>
					<div class="cf-carousel__dots js-carousel-dots" role="tablist"></div>
					<button class="cf-carousel__nav js-carousel-next" aria-label="<?php esc_attr_e( 'Siguiente', 'costa-frutal' ); ?>" type="button">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
					</button>
				</div>
			</div>
		<?php else : ?>
			<p style="text-align:center;color:var(--cf-text-muted)"><?php esc_html_e( 'Todavía no hay testimonios cargados.', 'costa-frutal' ); ?></p>
		<?php endif; ?>
	</div>
</section>
