<?php
/**
 * Archive product override (categoría de menú).
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

get_header();

$queried = get_queried_object();
$cat_name = ( $queried && ! is_wp_error( $queried ) ) ? $queried->name : __( 'Menú', 'costa-frutal' );
$cat_desc = ( $queried && ! is_wp_error( $queried ) ) ? term_description( $queried ) : '';
?>
<section class="cf-section cf-section--tight cf-reveal">
	<div class="cf-container">
		<a href="<?php echo esc_url( home_url( '/#menu' ) ); ?>" style="color:var(--cf-text-muted);font-size:.85rem">&larr; <?php esc_html_e( 'Volver al inicio', 'costa-frutal' ); ?></a>
		<h1 class="cf-section__title" style="margin-top:.4rem"><?php echo esc_html( $cat_name ); ?></h1>
		<?php if ( $cat_desc ) : ?>
			<div class="cf-section__lead" style="max-width:48rem"><?php echo wp_kses_post( $cat_desc ); ?></div>
		<?php endif; ?>

		<div class="cf-grid cf-grid--cards js-menu-grid" style="margin-top:2rem">
			<?php if ( have_posts() ) : while ( have_posts() ) : the_post();
				global $product;
				if ( ! $product ) { continue; }
				$pd = cf_get_product_data( $product );
				if ( ! $pd ) { continue; }
				get_template_part( 'template-parts/product', 'card', array( 'data' => $pd ) );
			endwhile; else : ?>
				<p style="grid-column:1/-1;text-align:center;color:var(--cf-text-muted)"><?php esc_html_e( 'No hay productos en esta categoría.', 'costa-frutal' ); ?></p>
			<?php endif; ?>
		</div>
	</div>
</section>

<?php
get_footer();
