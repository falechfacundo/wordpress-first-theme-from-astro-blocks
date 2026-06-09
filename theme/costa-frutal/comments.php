<?php
/**
 * Comments template.
 *
 * @package CostaFrutal
 */

if ( post_password_required() ) {
	return;
}
?>
<div id="comments" class="comments-area" style="max-width:48rem;margin-top:2.5rem">
	<?php if ( have_comments() ) : ?>
		<h2 class="comments-title" style="font-family:var(--cf-font-display);font-size:1.4rem;margin:0 0 1rem">
			<?php
			$count = get_comments_number();
			if ( 1 === $count ) {
				printf( esc_html__( 'Un comentario en &ldquo;%s&rdquo;', 'costa-frutal' ), '<span>' . get_the_title() . '</span>' );
			} else {
				printf( esc_html( _n( '%s comentario', '%s comentarios', $count, 'costa-frutal' ) ), number_format_i18n( $count ) );
			}
			?>
		</h2>

		<ol class="comment-list" style="list-style:none;padding:0;margin:0 0 1.5rem;display:flex;flex-direction:column;gap:1rem">
			<?php wp_list_comments( array(
				'style'      => 'ol',
				'short_ping' => true,
				'avatar_size'=> 48,
			) ); ?>
		</ol>

		<?php the_comments_pagination( array(
			'prev_text' => '&laquo;',
			'next_text' => '&raquo;',
		) ); ?>

		<?php if ( ! comments_open() ) : ?>
			<p class="no-comments" style="color:var(--cf-text-muted)"><?php esc_html_e( 'Los comentarios están cerrados.', 'costa-frutal' ); ?></p>
		<?php endif; ?>
	<?php endif; ?>

	<?php
	comment_form( array(
		'class_form'  => 'comment-form cf-card',
		'class_submit'=> 'cf-btn cf-btn--fruit',
		'title_reply' => esc_html__( 'Dejá tu comentario', 'costa-frutal' ),
		'label_submit'=> esc_html__( 'Comentar', 'costa-frutal' ),
		'comment_field' => '<p><label for="comment">' . esc_html__( 'Comentario', 'costa-frutal' ) . '</label><textarea id="comment" name="comment" rows="5" class="cf-input" required></textarea></p>',
	) );
	?>
</div>
