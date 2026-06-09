<?php
/**
 * Single post/página-template.
 *
 * @package CostaFrutal
 */

get_header();
?>

<section class="cf-section">
	<div class="cf-container">
		<?php while ( have_posts() ) : the_post(); ?>
			<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
				<header class="entry-header" style="margin-bottom:1.5rem;max-width:48rem">
					<?php if ( has_post_thumbnail() ) : ?>
						<div style="border-radius:var(--cf-radius-lg);overflow:hidden;margin-bottom:1.2rem">
							<?php the_post_thumbnail( 'large' ); ?>
						</div>
					<?php endif; ?>
					<h1 class="entry-title" style="font-family:var(--cf-font-display);font-size:clamp(1.8rem,3.5vw,2.4rem);margin:0 0 .4rem"><?php the_title(); ?></h1>
					<p style="color:var(--cf-text-muted);font-size:.85rem;margin:0">
						<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
						· <?php the_author(); ?>
					</p>
				</header>

				<div class="entry-content" style="color:var(--cf-text-secondary);line-height:1.7;max-width:48rem">
					<?php
					the_content();
					wp_link_pages( array(
						'before' => '<div class="page-links">' . esc_html__( 'Páginas:', 'costa-frutal' ),
						'after'  => '</div>',
					) );
					?>
				</div>

				<footer class="entry-footer" style="margin-top:2rem;max-width:48rem;color:var(--cf-text-muted);font-size:.85rem">
					<?php
					$cats = get_the_category_list( ', ' );
					if ( $cats ) {
						echo '<span>' . esc_html__( 'Categorías:', 'costa-frutal' ) . ' ' . wp_kses_post( $cats ) . '</span>';
					}
					?>
				</footer>
			</article>

			<?php if ( comments_open() || get_comments_number() ) comments_template(); ?>
		<?php endwhile; ?>
	</div>
</section>

<?php
get_footer();
