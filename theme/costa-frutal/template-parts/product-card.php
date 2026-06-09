<?php
/**
 * Template part: product card.
 *
 * Variables:
 *  - $args['data'] (array) output de cf_get_product_data()
 *
 * @package CostaFrutal
 */

if ( empty( $args['data'] ) ) { return; }
$d = $args['data'];

$tags_json  = wp_json_encode( $d['tags'] );
$sizes_json = wp_json_encode( $d['sizes'] );
$sweet_json = wp_json_encode( $d['sweeteners'] );
?>
<article class="cf-product js-menu-item"
	data-id="<?php echo esc_attr( $d['id'] ); ?>"
	data-cat="<?php echo esc_attr( $d['category'] ); ?>"
	data-name="<?php echo esc_attr( $d['name'] ); ?>"
	data-desc="<?php echo esc_attr( wp_strip_all_tags( $d['description'] ) ); ?>"
	data-emoji="<?php echo esc_attr( $d['emoji'] ); ?>"
	data-tone="<?php echo esc_attr( $d['tone'] ); ?>"
	data-sizes='<?php echo esc_attr( $sizes_json ); ?>'
	data-sweeteners='<?php echo esc_attr( $sweet_json ); ?>'
	data-url="<?php echo esc_url( get_permalink( $d['id'] ) ); ?>"
	role="button" tabindex="0">
	<div class="cf-product__thumb cf-product__thumb--<?php echo esc_attr( $d['tone'] ); ?>">
		<?php if ( $d['image'] ) : ?>
			<img src="<?php echo esc_url( $d['image'] ); ?>" alt="<?php echo esc_attr( $d['name'] ); ?>" loading="lazy">
		<?php else : ?>
			<span aria-hidden="true"><?php echo esc_html( $d['emoji'] ); ?></span>
		<?php endif; ?>
	</div>
	<h3 class="cf-product__name"><?php echo esc_html( $d['name'] ); ?></h3>
	<p class="cf-product__desc"><?php echo esc_html( $d['description'] ); ?></p>
	<?php if ( ! empty( $d['tags'] ) ) : ?>
		<div class="cf-product__tags">
			<?php foreach ( $d['tags'] as $t ) : ?>
				<span class="cf-product__tag"><?php echo esc_html( $t ); ?></span>
			<?php endforeach; ?>
		</div>
	<?php endif; ?>
	<div class="cf-product__cta">
		<button class="cf-product__quickadd js-quick-add" type="button" aria-label="<?php esc_attr_e( 'Agregar al pedido', 'costa-frutal' ); ?>">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
		</button>
		<div class="cf-product__cta-right js-modal-trigger">
			<span><?php esc_html_e( 'Ver opciones', 'costa-frutal' ); ?></span>
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
		</div>
	</div>
</article>
