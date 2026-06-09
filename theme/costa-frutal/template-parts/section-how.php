<?php
/**
 * Section: Cómo funciona
 *
 * @package CostaFrutal
 */

$steps = array(
	array(
		'icon'  => 'search',
		'title' => __( 'Elegís tus productos', 'costa-frutal' ),
		'text'  => __( 'Recorré el menú, elegí tamaños, endulzantes y agregá al pedido.', 'costa-frutal' ),
		'color' => 'lime',
		'emoji' => '🥤',
	),
	array(
		'icon'  => 'bag',
		'title' => __( 'Armás tu pedido', 'costa-frutal' ),
		'text'  => __( 'Revisá el carrito, ajustá cantidades y dejá tus datos de entrega.', 'costa-frutal' ),
		'color' => 'mango',
		'emoji' => '🛒',
	),
	array(
		'icon'  => 'chat',
		'title' => __( 'Lo enviás por WhatsApp', 'costa-frutal' ),
		'text'  => __( 'Con un solo click se abre WhatsApp con el pedido completo y listo.', 'costa-frutal' ),
		'color' => 'passion',
		'emoji' => '💬',
	),
	array(
		'icon'  => 'truck',
		'title' => __( 'Coordinamos entrega y pago', 'costa-frutal' ),
		'text'  => __( 'Te confirmamos el horario y la forma de pago. Delivery en 30–45 min.', 'costa-frutal' ),
		'color' => 'berry',
		'emoji' => '🛵',
	),
);
?>
<section id="como-funciona" class="cf-section cf-section--alt cf-reveal" aria-labelledby="cf-how-title">
	<div class="cf-container">
		<div class="cf-section__head">
			<span class="cf-eyebrow"><?php esc_html_e( 'Cómo funciona', 'costa-frutal' ); ?></span>
			<h2 id="cf-how-title" class="cf-section__title"><?php esc_html_e( 'Pedir es', 'costa-frutal' ); ?> <span class="cf-text-gradient-fresh"><?php esc_html_e( 'así de fácil', 'costa-frutal' ); ?></span></h2>
			<p class="cf-section__lead"><?php esc_html_e( 'Cuatro pasos. Sin registrarte, sin apps. Todo por WhatsApp.', 'costa-frutal' ); ?></p>
		</div>

		<div class="cf-grid cf-grid--steps">
			<?php foreach ( $steps as $i => $s ) : ?>
				<div class="cf-step cf-reveal">
					<span class="cf-step__num"><?php echo esc_html( (string) ( $i + 1 ) ); ?></span>
					<div class="cf-icon-box cf-icon-box--<?php echo esc_attr( $s['color'] ); ?>">
						<?php if ( 'search' === $s['icon'] ) : ?>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
						<?php elseif ( 'bag' === $s['icon'] ) : ?>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
						<?php elseif ( 'chat' === $s['icon'] ) : ?>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
						<?php else : ?>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
						<?php endif; ?>
					</div>
					<h3><?php echo esc_html( $s['title'] ); ?></h3>
					<p><?php echo esc_html( $s['text'] ); ?></p>
					<span class="cf-step__emoji" aria-hidden="true"><?php echo esc_html( $s['emoji'] ); ?></span>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
