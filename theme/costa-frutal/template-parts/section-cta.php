<?php
/**
 * Section: CTA Final
 *
 * @package CostaFrutal
 */

$wa_msg = (string) get_theme_mod( 'cf_whatsapp_default_msg', 'Hola Costa Frutal, quiero hacer un pedido:' );
?>
<section class="cf-section cf-cta cf-reveal" aria-labelledby="cf-cta-title">
	<div class="cf-blob" style="width:500px;height:500px;left:-8%;top:-20%;background:#D9F99D"></div>
	<div class="cf-blob" style="width:400px;height:400px;right:-5%;bottom:-10%;background:#FED7AA"></div>
	<div class="cf-blob" style="width:320px;height:320px;left:40%;top:40%;background:#FEF3C7"></div>

	<div class="cf-container" style="position:relative;text-align:center;max-width:48rem">
		<span class="cf-hero__tag" style="margin-bottom:1.2rem">
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L19 9l-3.7 3.2.9 5L12 14.8 7.8 17.2l.9-5L5 9l5.1-1.4z"/></svg>
			<?php esc_html_e( '¿Antojo de algo fresco?', 'costa-frutal' ); ?>
		</span>

		<h2 id="cf-cta-title" class="cf-cta__title"><?php esc_html_e( 'Pedí tu', 'costa-frutal' ); ?> <span class="cf-text-gradient-fresh"><?php esc_html_e( 'momento fresco', 'costa-frutal' ); ?></span> <?php esc_html_e( 'ahora', 'costa-frutal' ); ?></h2>

		<p class="cf-cta__lead"><?php esc_html_e( 'Estamos a un WhatsApp de distancia. Te respondemos en minutos y en 30-45 minutos tenés tu pedido en la puerta.', 'costa-frutal' ); ?></p>

		<div class="cf-cta__buttons">
			<a class="cf-btn cf-btn--fruit cf-btn--lg" href="<?php echo esc_url( cf_wa_link( $wa_msg ) ); ?>" target="_blank" rel="noopener noreferrer">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
				<?php esc_html_e( 'Pedir por WhatsApp', 'costa-frutal' ); ?>
			</a>
			<a class="cf-btn cf-btn--ghost cf-btn--lg" href="#menu">
				<?php esc_html_e( 'Ver el menú', 'costa-frutal' ); ?>
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
			</a>
		</div>
	</div>
</section>
