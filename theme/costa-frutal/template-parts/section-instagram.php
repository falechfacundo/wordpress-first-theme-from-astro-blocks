<?php
/**
 * Section: Instagram (mosaico).
 *
 * @package CostaFrutal
 */

$ig_url    = (string) get_theme_mod( 'cf_instagram_url', 'https://instagram.com/costafrutal' );
$ig_handle = (string) get_theme_mod( 'cf_instagram_handle', '@costafrutal' );

$layout = array(
	array( 'col' => 'span-2c', 'row' => 'span-2r', 'featured' => true  ),
	array( 'col' => 'span-2c', 'row' => 'span-1r', 'featured' => false ),
	array( 'col' => 'span-1c', 'row' => 'span-1r', 'featured' => false ),
	array( 'col' => 'span-1c', 'row' => 'span-1r', 'featured' => false ),
	array( 'col' => 'span-1c', 'row' => 'span-1r', 'featured' => false ),
	array( 'col' => 'span-1c', 'row' => 'span-1r', 'featured' => false ),
	array( 'col' => 'span-2c', 'row' => 'span-1r', 'featured' => false ),
	array( 'col' => 'span-2c', 'row' => 'span-1r', 'featured' => false ),
);

$ig_posts = array();
for ( $i = 1; $i <= 8; $i++ ) {
	$ig_posts[] = array(
		'emoji'   => (string) get_theme_mod( "cf_ig_post_{$i}_emoji", '' ),
		'caption' => (string) get_theme_mod( "cf_ig_post_{$i}_caption", '' ),
		'tone'    => (string) get_theme_mod( "cf_ig_post_{$i}_tone", 'lime' ),
	);
}
?>
<section id="instagram" class="cf-section cf-section--alt cf-reveal" aria-labelledby="cf-ig-title">
	<div class="cf-container">
		<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:2rem">
			<div>
				<span class="cf-eyebrow"><?php esc_html_e( 'Instagram', 'costa-frutal' ); ?></span>
				<h2 id="cf-ig-title" class="cf-section__title" style="font-size:clamp(1.8rem,3.5vw,2.4rem);margin:0"><?php esc_html_e( 'Seguinos en', 'costa-frutal' ); ?> <span class="cf-text-gradient-fresh"><?php echo esc_html( $ig_handle ); ?></span></h2>
			</div>
			<a class="cf-btn cf-btn--fruit cf-btn--sm" href="<?php echo esc_url( $ig_url ); ?>" target="_blank" rel="noopener noreferrer">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
				</svg>
				<?php esc_html_e( 'Seguinos', 'costa-frutal' ); ?>
			</a>
		</div>

		<div class="cf-ig">
			<?php foreach ( $ig_posts as $i => $p ) :
				$cfg = $layout[ $i ];
				$emoji = $p['emoji'] ?: ( array( '🥬', '🥭', '🍮', '🍓', '🍍', '🍰', '🍊', '🥮' )[ $i ] );
				$tone  = in_array( $p['tone'], array( 'lime','mango','passion','berry','mint','cream' ), true ) ? $p['tone'] : 'lime';
				$caption = $p['caption'] ?: __( 'Seguinos para más', 'costa-frutal' );
			?>
				<a class="cf-ig__tile cf-ig__tile--<?php echo esc_attr( $cfg['col'] ); ?> cf-ig__tile--<?php echo esc_attr( $cfg['row'] ); ?> cf-ig__tile--<?php echo esc_attr( $tone ); ?><?php echo $cfg['featured'] ? ' cf-ig__tile--featured' : ''; ?>" href="<?php echo esc_url( $ig_url ); ?>" target="_blank" rel="noopener noreferrer" aria-label="<?php echo esc_attr( $caption ); ?>">
					<span class="cf-ig__emoji" aria-hidden="true"><?php echo esc_html( $emoji ); ?></span>
					<div class="cf-ig__overlay">
						<div class="cf-ig__overlay-meta">
							<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
							<?php echo esc_html( $ig_handle ); ?>
						</div>
						<p class="cf-ig__overlay-caption"><?php echo esc_html( $caption ); ?></p>
					</div>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>
