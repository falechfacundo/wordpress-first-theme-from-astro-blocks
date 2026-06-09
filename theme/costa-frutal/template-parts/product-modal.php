<?php
/**
 * Template part: product modal (abierto por menu.js al clickear un card).
 *
 * @package CostaFrutal
 */
?>
<div class="cf-modal js-product-modal" role="dialog" aria-modal="true" aria-labelledby="cf-modal-title" aria-hidden="true">
	<div class="cf-modal__backdrop js-modal-close" aria-hidden="true"></div>
	<div class="cf-modal__panel">
		<button class="cf-modal__close js-modal-close" aria-label="<?php esc_attr_e( 'Cerrar', 'costa-frutal' ); ?>" type="button">
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
		</button>

		<div class="cf-modal__thumb cf-product__thumb--lime js-modal-thumb">🥤</div>
		<h3 class="cf-modal__title js-modal-title" id="cf-modal-title"></h3>
		<p class="cf-modal__desc js-modal-desc"></p>

		<div class="cf-modal__group">
			<span class="cf-modal__group-label"><?php esc_html_e( 'Tamaño', 'costa-frutal' ); ?></span>
			<div class="cf-options js-modal-sizes"></div>
		</div>

		<div class="cf-modal__group js-modal-sweet-group">
			<span class="cf-modal__group-label"><?php esc_html_e( 'Endulzante', 'costa-frutal' ); ?></span>
			<div class="cf-options js-modal-sweeteners"></div>
		</div>

		<button class="cf-btn cf-btn--fruit cf-btn--block cf-btn--lg js-modal-add" type="button">
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
			<?php esc_html_e( 'Agregar al pedido', 'costa-frutal' ); ?>
		</button>
	</div>
</div>
