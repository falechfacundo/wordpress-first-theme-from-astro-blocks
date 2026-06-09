<?php
/**
 * Template part: cart drawer (lateral).
 *
 * @package CostaFrutal
 */
?>
<aside class="cf-drawer js-cart-drawer" aria-hidden="true">
	<div class="cf-drawer__backdrop js-cart-backdrop" aria-hidden="true"></div>
	<div class="cf-drawer__panel" role="dialog" aria-labelledby="cf-drawer-title" aria-modal="true">
		<header class="cf-drawer__header">
			<h2 class="cf-drawer__title" id="cf-drawer-title"><?php esc_html_e( 'Tu pedido', 'costa-frutal' ); ?></h2>
			<button class="cf-drawer__close js-cart-close" aria-label="<?php esc_attr_e( 'Cerrar', 'costa-frutal' ); ?>" type="button">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
			</button>
		</header>

		<div class="cf-drawer__body">
			<div class="js-cart-list">
				<div class="cf-drawer__empty">
					<span>🧺</span>
					<p style="margin:0 0 .25rem;font-weight:600;color:var(--cf-text-primary)"><?php esc_html_e( 'Tu pedido está vacío', 'costa-frutal' ); ?></p>
					<p style="margin:0;font-size:.85rem"><?php esc_html_e( 'Agregá productos del menú y te los enviamos por WhatsApp.', 'costa-frutal' ); ?></p>
				</div>
			</div>
		</div>

		<footer class="cf-drawer__footer">
			<div class="cf-drawer__total">
				<span class="cf-drawer__total-label"><?php esc_html_e( 'Total ítems', 'costa-frutal' ); ?></span>
				<span class="cf-drawer__total-value js-cart-total">—</span>
			</div>
			<p class="cf-drawer__note"><?php esc_html_e( 'Te respondemos en minutos y coordinamos entrega y pago.', 'costa-frutal' ); ?></p>
			<button class="cf-btn cf-btn--fruit cf-btn--block cf-btn--lg js-cart-send" type="button">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
				<?php esc_html_e( 'Enviar pedido por WhatsApp', 'costa-frutal' ); ?>
			</button>
		</footer>
	</div>
</aside>
