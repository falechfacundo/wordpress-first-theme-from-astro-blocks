<?php
/**
 * Section: Menú (con tabs por categoría, búsqueda y grid de productos).
 *
 * @package CostaFrutal
 */

if ( ! class_exists( 'WooCommerce' ) ) {
	echo '<section id="menu" class="cf-section"><div class="cf-container"><p>WooCommerce no está activo. Activá el plugin para ver el menú.</p></div></section>';
	return;
}

$cat_terms = get_terms( array(
	'taxonomy'   => 'product_cat',
	'hide_empty' => false,
	'orderby'    => 'menu_order',
	'order'      => 'ASC',
) );
if ( is_wp_error( $cat_terms ) ) {
	$cat_terms = array();
}

$categories = array();
foreach ( $cat_terms as $t ) {
	$categories[] = array(
		'key'     => $t->slug,
		'label'   => $t->name,
		'tagline' => '',
		'emoji'   => (string) get_term_meta( $t->term_id, 'cf_emoji', true ),
		'count'   => $t->count,
	);
}

/* Taglines y emojis fallback (por si no hay term meta) */
$fallback = array(
	'jugos'   => array( 'tagline' => __( 'Prensados al momento', 'costa-frutal' ),    'emoji' => '🥤' ),
	'batidos' => array( 'tagline' => __( 'Cremosos y energéticos', 'costa-frutal' ),   'emoji' => '🥛' ),
	'helados' => array( 'tagline' => __( 'Artesanales, sin apuro', 'costa-frutal' ),   'emoji' => '🍦' ),
	'postres' => array( 'tagline' => __( 'Frescos y de estación', 'costa-frutal' ),    'emoji' => '🍧' ),
);
foreach ( $categories as &$c ) {
	if ( isset( $fallback[ $c['key'] ] ) ) {
		$c['tagline'] = $c['tagline'] ?: $fallback[ $c['key'] ]['tagline'];
		$c['emoji']   = $c['emoji']   ?: $fallback[ $c['key'] ]['emoji'];
	}
}
unset( $c );

/* Si no hay cats aún (seed no ejecutado), intentar correrlo */
if ( empty( $categories ) && ! get_option( 'cf_seeded' ) ) {
	cf_seed_data();
	$cat_terms = get_terms( array( 'taxonomy' => 'product_cat', 'hide_empty' => false ) );
	if ( ! is_wp_error( $cat_terms ) ) {
		foreach ( $cat_terms as $t ) {
			$categories[] = array(
				'key' => $t->slug, 'label' => $t->name, 'tagline' => '',
				'emoji' => (string) get_term_meta( $t->term_id, 'cf_emoji', true ),
				'count' => $t->count,
			);
		}
	}
}

$first_cat = $categories[0]['key'] ?? 'jugos';
?>
<section id="menu" class="cf-section cf-reveal" aria-labelledby="cf-menu-title">
	<div class="cf-container">
		<div class="cf-section__head">
			<span class="cf-eyebrow"><?php esc_html_e( 'Nuestro menú', 'costa-frutal' ); ?></span>
			<h2 id="cf-menu-title" class="cf-section__title"><?php esc_html_e( 'Elegí tus', 'costa-frutal' ); ?> <span class="cf-text-gradient-fresh"><?php esc_html_e( 'favoritos', 'costa-frutal' ); ?></span></h2>
			<p class="cf-section__lead"><?php esc_html_e( 'Más de 30 opciones entre jugos, batidos, helados y postres frescos.', 'costa-frutal' ); ?></p>
		</div>

		<?php if ( ! empty( $categories ) ) : ?>
			<div class="cf-search">
				<svg class="cf-search__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
				<input type="text" class="cf-input js-menu-search" placeholder="<?php esc_attr_e( 'Buscar en el menú...', 'costa-frutal' ); ?>" aria-label="<?php esc_attr_e( 'Buscar en el menú', 'costa-frutal' ); ?>">
			</div>

			<div class="cf-tabs" role="tablist" aria-label="<?php esc_attr_e( 'Categorías', 'costa-frutal' ); ?>">
				<?php foreach ( $categories as $i => $c ) : ?>
					<button class="cf-pill js-tab" role="tab" type="button"
						data-cat="<?php echo esc_attr( $c['key'] ); ?>"
						data-tagline="<?php echo esc_attr( $c['tagline'] ); ?>"
						aria-selected="<?php echo $i === 0 ? 'true' : 'false'; ?>">
						<?php if ( $c['emoji'] ) : ?><span><?php echo esc_html( $c['emoji'] ); ?></span><?php endif; ?>
						<?php echo esc_html( $c['label'] ); ?>
						<span class="cf-tabs__count"><?php echo (int) $c['count']; ?></span>
					</button>
				<?php endforeach; ?>
			</div>

			<div class="cf-menu-meta">
				<span class="js-menu-tagline"><?php echo esc_html( $categories[0]['tagline'] ); ?></span>
				<span><span class="js-menu-count">0</span> <?php esc_html_e( 'productos', 'costa-frutal' ); ?></span>
			</div>

			<div class="cf-grid cf-grid--cards js-menu-grid">
				<?php
				$products = get_posts( array(
					'post_type'      => 'product',
					'posts_per_page' => -1,
					'orderby'        => 'menu_order title',
					'order'          => 'ASC',
				) );
				if ( $products ) :
					foreach ( $products as $p ) :
						$product = wc_get_product( $p );
						if ( ! $product ) { continue; }
						$pd = cf_get_product_data( $product );
						if ( ! $pd ) { continue; }
						get_template_part( 'template-parts/product', 'card', array( 'data' => $pd ) );
					endforeach;
				endif;
				?>
			</div>

			<div class="cf-menu-empty js-menu-empty" hidden>
				<span>🔍</span>
				<p><?php esc_html_e( 'No encontramos productos con tu búsqueda.', 'costa-frutal' ); ?></p>
			</div>

			<div class="cf-menu-cta">
				<p><?php esc_html_e( '¿No encontrás lo que buscás? Pedinos por WhatsApp y te armamos algo a medida.', 'costa-frutal' ); ?></p>
			</div>
		<?php else : ?>
			<p style="text-align:center;color:var(--cf-text-muted)"><?php esc_html_e( 'No hay productos cargados. Activá el seed desde el Customizer (Costa Frutal → Carga inicial de datos).', 'costa-frutal' ); ?></p>
		<?php endif; ?>
	</div>

</section>
