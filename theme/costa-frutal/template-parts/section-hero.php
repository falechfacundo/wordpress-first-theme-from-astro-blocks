<?php
/**
 * Section: Hero
 *
 * @package CostaFrutal
 */

$eyebrow   = (string) get_theme_mod( 'cf_hero_eyebrow', 'Recién hechos · Delivery en Costa de Oro' );
$title     = (string) get_theme_mod( 'cf_hero_title', 'Jugos naturales, batidos y postres frescos a tu puerta' );
$lead      = (string) get_theme_mod( 'cf_hero_lead', 'Jugos naturales, batidos y postres frescos directo a tu puerta. Ingredientes seleccionados, sabores reales y entrega rápida en Costa de Oro, Uruguay.' );
$stars_txt = (string) get_theme_mod( 'cf_hero_stars_text', '4.9 · +500 pedidos' );
$delivery  = (string) get_theme_mod( 'cf_delivery_zone', 'Costa de Oro y zonas cercanas' );
$wa_msg    = (string) get_theme_mod( 'cf_whatsapp_default_msg', 'Hola Costa Frutal, quiero hacer un pedido:' );

/* Dividir el título en palabras para animar */
$words = preg_split( '/\s+/', $title );

$fruits = array(
	array( 'emoji' => '🍊', 'size' => 84, 'x' => '8%',  'y' => '20%', 'delay' => 0   ),
	array( 'emoji' => '🥭', 'size' => 64, 'x' => '88%', 'y' => '12%', 'delay' => 0.6 ),
	array( 'emoji' => '🍓', 'size' => 70, 'x' => '78%', 'y' => '60%', 'delay' => 1.2 ),
	array( 'emoji' => '🥥', 'size' => 58, 'x' => '6%',  'y' => '68%', 'delay' => 0.4 ),
	array( 'emoji' => '🍋', 'size' => 50, 'x' => '92%', 'y' => '40%', 'delay' => 1.8 ),
	array( 'emoji' => '🍇', 'size' => 54, 'x' => '15%', 'y' => '88%', 'delay' => 2.2 ),
	array( 'emoji' => '🥝', 'size' => 48, 'x' => '48%', 'y' => '8%',  'delay' => 0.8 ),
	array( 'emoji' => '🍍', 'size' => 76, 'x' => '60%', 'y' => '78%', 'delay' => 1.4 ),
);
?>
<section id="hero" class="cf-hero js-hero" aria-labelledby="cf-hero-title">
	<div class="cf-blob" style="width:480px;height:480px;left:-10%;top:-5%;background:#D9F99D"></div>
	<div class="cf-blob" style="width:420px;height:420px;right:-8%;top:20%;background:#FED7AA"></div>
	<div class="cf-blob" style="width:360px;height:360px;left:40%;top:60%;background:#FEF3C7"></div>

	<?php foreach ( $fruits as $f ) : ?>
		<span class="cf-hero__fruit" style="left:<?php echo esc_attr( $f['x'] ); ?>;top:<?php echo esc_attr( $f['y'] ); ?>;font-size:<?php echo esc_attr( $f['size'] ); ?>px;animation-delay:<?php echo esc_attr( $f['delay'] ); ?>s" aria-hidden="true"><?php echo esc_html( $f['emoji'] ); ?></span>
	<?php endforeach; ?>

	<div class="cf-hero__inner">
		<div class="cf-hero__content">
			<span class="cf-hero__tag">
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M12 3l1.9 4.6L19 9l-3.7 3.2.9 5L12 14.8 7.8 17.2l.9-5L5 9l5.1-1.4z"/>
				</svg>
				<?php echo esc_html( $eyebrow ); ?>
			</span>

			<h1 id="cf-hero-title" class="cf-hero__title">
				<?php foreach ( $words as $w ) : ?>
					<span class="word<?php echo ( $w === 'frescos' || $w === 'fresco' ) ? ' cf-text-gradient-fresh' : ''; ?>"><?php echo esc_html( $w ); ?></span>
				<?php endforeach; ?>
			</h1>

			<p class="cf-hero__lead"><?php echo esc_html( $lead ); ?></p>

			<div class="cf-hero__cta">
				<a class="cf-btn cf-btn--fruit" href="<?php echo esc_url( cf_wa_link( $wa_msg ) ); ?>" target="_blank" rel="noopener noreferrer">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
					</svg>
					<?php esc_html_e( 'Pedir por WhatsApp', 'costa-frutal' ); ?>
				</a>
				<a class="cf-btn cf-btn--ghost" href="#menu">
					<?php esc_html_e( 'Ver menú', 'costa-frutal' ); ?>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
					</svg>
				</a>
			</div>

			<div class="cf-hero__meta">
				<span class="cf-hero__stars" aria-label="<?php esc_attr_e( 'Calificación 4.9 de 5', 'costa-frutal' ); ?>">
					<?php for ( $i = 0; $i < 5; $i++ ) : ?>
						<svg width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="1" aria-hidden="true">
							<polygon points="12 2 15.1 8.6 22 9.3 16.7 14 18.2 21 12 17.3 5.8 21 7.3 14 2 9.3 8.9 8.6"/>
						</svg>
					<?php endfor; ?>
				</span>
				<span><?php echo esc_html( $stars_txt ); ?></span>
				<span aria-hidden="true">·</span>
				<span><?php echo esc_html( $delivery ); ?></span>
				<span aria-hidden="true">·</span>
				<span><?php esc_html_e( 'Hecho al momento', 'costa-frutal' ); ?></span>
			</div>
		</div>
	</div>

	<div class="cf-hero__scroll" aria-hidden="true">
		<span>SCROLL</span>
		<div class="cf-hero__scroll-line"></div>
	</div>
</section>
