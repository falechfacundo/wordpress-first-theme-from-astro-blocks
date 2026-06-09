<?php
/**
 * Single product override.
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>

<section class="cf-section cf-section--tight">
	<div class="cf-container">
		<?php while ( have_posts() ) : the_post();
			global $product;
			if ( ! $product ) { continue; }
			$pd = cf_get_product_data( $product );
			if ( ! $pd ) { continue; }
		?>
			<div class="cf-card" style="display:grid;grid-template-columns:1fr 1fr;gap:2rem;align-items:start">
				<div class="cf-product__thumb cf-product__thumb--<?php echo esc_attr( $pd['tone'] ); ?>" style="font-size:7rem;aspect-ratio:1/1;border-radius:var(--cf-radius-lg)">
					<?php if ( $pd['image'] ) : ?>
						<img src="<?php echo esc_url( $pd['image'] ); ?>" alt="<?php echo esc_attr( $pd['name'] ); ?>" style="width:100%;height:100%;object-fit:cover;border-radius:var(--cf-radius-lg)">
					<?php else : ?>
						<span aria-hidden="true"><?php echo esc_html( $pd['emoji'] ); ?></span>
					<?php endif; ?>
				</div>
				<div>
					<a href="<?php echo esc_url( home_url( '/#menu' ) ); ?>" style="color:var(--cf-text-muted);font-size:.85rem">&larr; <?php esc_html_e( 'Volver al menú', 'costa-frutal' ); ?></a>
					<h1 style="font-family:var(--cf-font-display);font-size:2.2rem;margin:.3rem 0 0.6rem"><?php the_title(); ?></h1>
					<p style="color:var(--cf-text-secondary);font-size:1rem;line-height:1.6;margin-bottom:1.5rem"><?php echo esc_html( $pd['description'] ); ?></p>

					<article class="js-menu-item"
						data-id="<?php echo esc_attr( $pd['id'] ); ?>"
						data-cat="<?php echo esc_attr( $pd['category'] ); ?>"
						data-name="<?php echo esc_attr( $pd['name'] ); ?>"
						data-desc="<?php echo esc_attr( wp_strip_all_tags( $pd['description'] ) ); ?>"
						data-emoji="<?php echo esc_attr( $pd['emoji'] ); ?>"
						data-tone="<?php echo esc_attr( $pd['tone'] ); ?>"
						data-sizes='<?php echo esc_attr( wp_json_encode( $pd['sizes'] ) ); ?>'
						data-sweeteners='<?php echo esc_attr( wp_json_encode( $pd['sweeteners'] ) ); ?>'
						data-url="<?php echo esc_url( get_permalink( $pd['id'] ) ); ?>">
						<button class="cf-btn cf-btn--fruit cf-btn--lg js-open-product" type="button">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
							<?php esc_html_e( 'Elegir tamaño y agregar', 'costa-frutal' ); ?>
						</button>
					</article>
				</div>
			</div>
		<?php endwhile; ?>
	</div>
</section>

<?php
get_footer();
