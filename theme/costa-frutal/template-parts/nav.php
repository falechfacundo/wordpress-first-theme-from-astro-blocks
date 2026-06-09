<?php
/**
 * Template part: Navbar.
 *
 * @package CostaFrutal
 */

$brand = get_theme_mod( 'cf_business_name', 'Costa Frutal' );
?>
<nav class="cf-nav js-nav" aria-label="<?php esc_attr_e( 'Navegación principal', 'costa-frutal' ); ?>">
	<div class="cf-nav__inner">
		<a class="cf-nav__brand" href="#hero" aria-label="<?php echo esc_attr( $brand ); ?>">
			<span class="cf-nav__brand-mark" aria-hidden="true">🍊</span>
			<span><?php echo esc_html( $brand ); ?> <em></em></span>
		</a>

		<div class="cf-nav__links">
			<a class="cf-nav__link" href="#menu"><?php esc_html_e( 'Menú', 'costa-frutal' ); ?></a>
			<a class="cf-nav__link" href="#beneficios"><?php esc_html_e( 'Beneficios', 'costa-frutal' ); ?></a>
			<a class="cf-nav__link" href="#como-funciona"><?php esc_html_e( 'Cómo pedir', 'costa-frutal' ); ?></a>
			<a class="cf-nav__link" href="#testimonios"><?php esc_html_e( 'Testimonios', 'costa-frutal' ); ?></a>
			<a class="cf-nav__link" href="#instagram"><?php esc_html_e( 'Instagram', 'costa-frutal' ); ?></a>
		</div>

		<div class="cf-nav__cta">
			<button class="cf-nav__icon js-open-cart" aria-label="<?php esc_attr_e( 'Ver pedido', 'costa-frutal' ); ?>" type="button">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
					<path d="M3 6h18"/>
					<path d="M16 10a4 4 0 0 1-8 0"/>
				</svg>
				<span class="cf-nav__count js-cart-count" hidden>0</span>
			</button>

			<a class="cf-btn cf-btn--fruit cf-btn--sm nav-wa" href="<?php echo esc_url( cf_wa_link( cf_default_wa_message() ) ); ?>" target="_blank" rel="noopener noreferrer">
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
				</svg>
				<?php esc_html_e( 'Pedir ya', 'costa-frutal' ); ?>
			</a>

			<button class="cf-nav__burger js-nav-burger" aria-label="<?php esc_attr_e( 'Menú', 'costa-frutal' ); ?>" aria-expanded="false" type="button">
				<svg class="js-burger-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
				</svg>
				<svg class="js-burger-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" hidden>
					<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
				</svg>
			</button>
		</div>
	</div>

	<div class="cf-nav__panel js-nav-panel">
		<a href="#menu"><?php esc_html_e( 'Menú', 'costa-frutal' ); ?></a>
		<a href="#beneficios"><?php esc_html_e( 'Beneficios', 'costa-frutal' ); ?></a>
		<a href="#como-funciona"><?php esc_html_e( 'Cómo pedir', 'costa-frutal' ); ?></a>
		<a href="#testimonios"><?php esc_html_e( 'Testimonios', 'costa-frutal' ); ?></a>
		<a href="#instagram"><?php esc_html_e( 'Instagram', 'costa-frutal' ); ?></a>
	</div>
</nav>
