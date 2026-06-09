<?php
/**
 * Section: Beneficios
 *
 * @package CostaFrutal
 */

$benefits = array(
	array(
		'icon'  => 'leaf',
		'title' => __( 'Fruta natural', 'costa-frutal' ),
		'text'  => __( 'Frutas frescas seleccionadas, sin pulpas artificiales ni conservantes.', 'costa-frutal' ),
		'color' => 'lime',
		'emoji' => '🍊',
	),
	array(
		'icon'  => 'sparkles',
		'title' => __( 'Con o sin azúcar', 'costa-frutal' ),
		'text'  => __( 'Elegí cómo lo querés: natural, con azúcar o con edulcorante. Vos decidís.', 'costa-frutal' ),
		'color' => 'mango',
		'emoji' => '✨',
	),
	array(
		'icon'  => 'truck',
		'title' => __( 'Entrega rápida', 'costa-frutal' ),
		'text'  => __( 'Delivery en Costa de Oro y zonas cercanas. Llega en 30 a 45 minutos.', 'costa-frutal' ),
		'color' => 'passion',
		'emoji' => '🛵',
	),
	array(
		'icon'  => 'drop',
		'title' => __( 'Preparado al momento', 'costa-frutal' ),
		'text'  => __( 'Cada pedido se arma al recibirlo. Nada de stock, todo bien fresco.', 'costa-frutal' ),
		'color' => 'berry',
		'emoji' => '🥤',
	),
);
?>
<section id="beneficios" class="cf-section cf-reveal" aria-labelledby="cf-beneficios-title">
	<div class="cf-container">
		<div class="cf-section__head">
			<span class="cf-eyebrow"><?php esc_html_e( 'Por qué Costa Frutal', 'costa-frutal' ); ?></span>
			<h2 id="cf-beneficios-title" class="cf-section__title"><?php esc_html_e( 'Hecho como', 'costa-frutal' ); ?> <span class="cf-text-gradient-fresh"><?php esc_html_e( 'en casa', 'costa-frutal' ); ?></span>, <?php esc_html_e( 'pero con onda', 'costa-frutal' ); ?></h2>
			<p class="cf-section__lead"><?php esc_html_e( 'Cuidamos cada detalle: desde la fruta hasta que llega a tu puerta.', 'costa-frutal' ); ?></p>
		</div>

		<div class="cf-grid cf-grid--benefits">
			<?php foreach ( $benefits as $b ) : ?>
				<div class="cf-card cf-card-hover cf-reveal">
					<div class="cf-icon-box cf-icon-box--<?php echo esc_attr( $b['color'] ); ?>">
						<?php if ( 'leaf' === $b['icon'] ) : ?>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 4 13V8a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2a7 7 0 0 1-7 7Z"/><path d="M4 13c0-3 2-5 5-5h6"/></svg>
						<?php elseif ( 'sparkles' === $b['icon'] ) : ?>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L19 9l-3.7 3.2.9 5L12 14.8 7.8 17.2l.9-5L5 9l5.1-1.4z"/></svg>
						<?php elseif ( 'truck' === $b['icon'] ) : ?>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
						<?php else : ?>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11Z"/></svg>
						<?php endif; ?>
					</div>
					<h3><?php echo esc_html( $b['title'] ); ?></h3>
					<p><?php echo esc_html( $b['text'] ); ?></p>
					<span class="cf-benefit__emoji" aria-hidden="true"><?php echo esc_html( $b['emoji'] ); ?></span>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
