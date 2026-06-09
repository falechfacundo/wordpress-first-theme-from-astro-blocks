<?php
/**
 * Footer.
 *
 * @package CostaFrutal
 */
?>
</main><!-- .cf-site-main -->

<?php get_template_part( 'template-parts/product-modal' ); ?>
<?php get_template_part( 'template-parts/cart-drawer' ); ?>

<?php get_template_part( 'template-parts/footer' ); ?>

<button class="cf-fab-cart js-open-cart" aria-label="<?php esc_attr_e( 'Ver pedido', 'costa-frutal' ); ?>" hidden>
	<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
		<path d="M3 6h18"/>
		<path d="M16 10a4 4 0 0 1-8 0"/>
	</svg>
	<span class="cf-fab-cart__count js-cart-count">0</span>
</button>

<div class="cf-toast js-toast" role="status" aria-live="polite">
	<span class="cf-toast__icon">✓</span>
	<span class="js-toast-text"><?php esc_html_e( '¡Agregado a tu pedido!', 'costa-frutal' ); ?></span>
</div>

<?php wp_footer(); ?>
</body>
</html>
