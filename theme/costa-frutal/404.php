<?php
/**
 * 404.
 *
 * @package CostaFrutal
 */

get_header();
?>
<section class="cf-section" style="text-align:center">
	<div class="cf-container" style="max-width:36rem">
		<span style="font-size:5rem;display:block;line-height:1" aria-hidden="true">🥤</span>
		<h1 class="cf-section__title" style="margin:1rem 0"><?php esc_html_e( 'Esa página se derritió como helado al sol.', 'costa-frutal' ); ?></h1>
		<p class="cf-section__lead"><?php esc_html_e( 'Volvé al inicio y seguí eligiendo productos frescos.', 'costa-frutal' ); ?></p>
		<a class="cf-btn cf-btn--fruit cf-btn--lg" href="<?php echo esc_url( home_url( '/' ) ); ?>">
			<?php esc_html_e( 'Volver al inicio', 'costa-frutal' ); ?>
		</a>
	</div>
</section>

<?php
get_footer();
