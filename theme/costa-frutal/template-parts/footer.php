<?php
/**
 * Footer del theme.
 *
 * @package CostaFrutal
 */

$brand       = (string) get_theme_mod( 'cf_business_name', 'Costa Frutal' );
$location    = (string) get_theme_mod( 'cf_brand_location', 'Costa de Oro, Uruguay' );
$wa_display  = (string) get_theme_mod( 'cf_whatsapp_display', '+598 99 778 899' );
$wa_number   = cf_wa_number();
$email       = (string) get_theme_mod( 'cf_email', 'hola@costafrutal.com.uy' );
$ig_url      = (string) get_theme_mod( 'cf_instagram_url', 'https://instagram.com/costafrutal' );
$fb_url      = (string) get_theme_mod( 'cf_facebook_url', 'https://facebook.com/costafrutal' );
$delivery    = (string) get_theme_mod( 'cf_delivery_zone', 'Costa de Oro y zonas cercanas' );
$hours       = (string) get_theme_mod( 'cf_hours', 'Mar–Dom · 10:00 a 21:00 hs' );
$tagline     = (string) get_theme_mod( 'cf_tagline', 'Jugos naturales, batidos y postres frescos directo a tu puerta' );
?>
<footer class="cf-footer">
	<div class="cf-footer__glow cf-footer__glow--lime"></div>
	<div class="cf-footer__glow cf-footer__glow--mango"></div>
	<div class="cf-footer__inner">
		<div class="cf-grid cf-grid--footer">
			<div>
				<a class="cf-footer__brand" href="#hero">
					<span class="cf-footer__brand-mark" aria-hidden="true">🍊</span>
					<?php echo esc_html( $brand ); ?>
				</a>
				<p class="cf-footer__lead"><?php echo esc_html( $tagline ); ?> en <?php echo esc_html( $location ); ?>.</p>
				<div class="cf-footer__socials">
					<a class="cf-footer__social" href="<?php echo esc_url( cf_wa_link() ); ?>" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
					</a>
					<a class="cf-footer__social" href="<?php echo esc_url( $ig_url ); ?>" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
					</a>
					<a class="cf-footer__social" href="<?php echo esc_url( $fb_url ); ?>" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
					</a>
				</div>
			</div>

			<?php if ( is_active_sidebar( 'footer-1' ) ) : ?>
				<div><?php dynamic_sidebar( 'footer-1' ); ?></div>
			<?php else : ?>
				<div>
					<h4 class="cf-footer__col-title"><?php esc_html_e( 'Navegación', 'costa-frutal' ); ?></h4>
					<?php if ( has_nav_menu( 'footer' ) ) : ?>
						<?php
						wp_nav_menu( array(
							'theme_location' => 'footer',
							'container'      => false,
							'menu_class'     => 'cf-footer__list',
							'depth'          => 1,
							'fallback_cb'    => false,
						) );
						?>
					<?php else : ?>
						<ul class="cf-footer__list">
							<li><a href="#menu"><?php esc_html_e( 'Menú', 'costa-frutal' ); ?></a></li>
							<li><a href="#beneficios"><?php esc_html_e( 'Beneficios', 'costa-frutal' ); ?></a></li>
							<li><a href="#como-funciona"><?php esc_html_e( 'Cómo pedir', 'costa-frutal' ); ?></a></li>
							<li><a href="#testimonios"><?php esc_html_e( 'Testimonios', 'costa-frutal' ); ?></a></li>
						</ul>
					<?php endif; ?>
				</div>
			<?php endif; ?>

			<?php if ( is_active_sidebar( 'footer-2' ) ) : ?>
				<div><?php dynamic_sidebar( 'footer-2' ); ?></div>
			<?php else : ?>
				<div>
					<h4 class="cf-footer__col-title"><?php esc_html_e( 'Contacto', 'costa-frutal' ); ?></h4>
					<div class="cf-footer__item">
						<span class="cf-footer__item-icon" aria-hidden="true">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
						</span>
						<a href="<?php echo esc_url( 'https://wa.me/' . $wa_number ); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html( $wa_display ); ?></a>
					</div>
					<div class="cf-footer__item">
						<span class="cf-footer__item-icon" aria-hidden="true">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><polyline points="4 4 12 13 20 4"/></svg>
						</span>
						<a href="mailto:<?php echo esc_attr( $email ); ?>"><?php echo esc_html( $email ); ?></a>
					</div>
				</div>
			<?php endif; ?>

			<div>
				<h4 class="cf-footer__col-title"><?php esc_html_e( 'Zona y horarios', 'costa-frutal' ); ?></h4>
				<div class="cf-footer__item">
					<span class="cf-footer__item-icon" aria-hidden="true">
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
					</span>
					<?php echo esc_html( $delivery ); ?>
				</div>
				<div class="cf-footer__item">
					<span class="cf-footer__item-icon" aria-hidden="true">
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>
					</span>
					<?php echo esc_html( $hours ); ?>
				</div>
			</div>
		</div>

		<div class="cf-footer__bottom">
			<span>© <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php echo esc_html( $brand ); ?>. <?php esc_html_e( 'Hecho con', 'costa-frutal' ); ?> <span style="color:var(--cf-mango-500)">♥</span> <?php esc_html_e( 'en', 'costa-frutal' ); ?> <?php echo esc_html( $location ); ?>.</span>
			<span><?php esc_html_e( 'Pedidos sólo por WhatsApp · Delivery local', 'costa-frutal' ); ?></span>
		</div>
	</div>
</footer>
