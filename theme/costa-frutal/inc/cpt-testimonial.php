<?php
/**
 * CPT: testimonio.
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

function cf_register_cpt_testimonial() {
	$labels = array(
		'name'               => __( 'Testimonios', 'costa-frutal' ),
		'singular_name'      => __( 'Testimonio', 'costa-frutal' ),
		'add_new_item'       => __( 'Agregar testimonio', 'costa-frutal' ),
		'edit_item'          => __( 'Editar testimonio', 'costa-frutal' ),
		'all_items'          => __( 'Todos los testimonios', 'costa-frutal' ),
		'menu_name'          => __( 'Testimonios', 'costa-frutal' ),
	);

	register_post_type( 'testimonio', array(
		'labels'             => $labels,
		'public'             => false,
		'publicly_queryable' => true,
		'show_ui'            => true,
		'show_in_menu'       => true,
		'show_in_rest'       => true,
		'menu_position'      => 21,
		'menu_icon'          => 'dashicons-format-quote',
		'supports'           => array( 'title', 'editor', 'thumbnail' ),
		'has_archive'        => false,
		'rewrite'            => false,
		'exclude_from_search'=> true,
		'capability_type'    => 'post',
	) );
}
add_action( 'init', 'cf_register_cpt_testimonial' );

/**
 * Metabox: rating, location, avatar.
 */
function cf_testimonial_metabox() {
	add_meta_box(
		'cf_testimonial_data',
		__( 'Datos del testimonio', 'costa-frutal' ),
		'cf_testimonial_metabox_html',
		'testimonio',
		'normal',
		'high'
	);
}
add_action( 'add_meta_boxes', 'cf_testimonial_metabox' );

function cf_testimonial_metabox_html( $post ) {
	wp_nonce_field( 'cf_save_testimonial', 'cf_testimonial_nonce' );
	$rating   = (int) get_post_meta( $post->ID, '_cf_rating', true );
	$location = (string) get_post_meta( $post->ID, '_cf_location', true );
	$avatar   = (string) get_post_meta( $post->ID, '_cf_avatar', true );
	?>
	<p>
		<label for="cf_rating"><strong><?php esc_html_e( 'Rating (1-5)', 'costa-frutal' ); ?></strong></label><br>
		<input type="number" min="1" max="5" id="cf_rating" name="cf_rating" value="<?php echo esc_attr( $rating ?: 5 ); ?>" style="width:80px">
	</p>
	<p>
		<label for="cf_location"><strong><?php esc_html_e( 'Localidad', 'costa-frutal' ); ?></strong></label><br>
		<input type="text" id="cf_location" name="cf_location" value="<?php echo esc_attr( $location ); ?>" class="widefat">
	</p>
	<p>
		<label for="cf_avatar"><strong><?php esc_html_e( 'Avatar (emoji)', 'costa-frutal' ); ?></strong></label><br>
		<input type="text" id="cf_avatar" name="cf_avatar" value="<?php echo esc_attr( $avatar ); ?>" maxlength="4" style="width:100px;font-size:1.4rem">
		<span style="margin-left:.5em;color:#666"><?php esc_html_e( 'Mostramos emoji como avatar. Si el testimonio tiene imagen destacada, se usa esa.', 'costa-frutal' ); ?></span>
	</p>
	<?php
}

function cf_testimonial_save( $post_id ) {
	if ( ! isset( $_POST['cf_testimonial_nonce'] ) || ! wp_verify_nonce( $_POST['cf_testimonial_nonce'], 'cf_save_testimonial' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	if ( isset( $_POST['cf_rating'] ) ) {
		$r = max( 1, min( 5, (int) $_POST['cf_rating'] ) );
		update_post_meta( $post_id, '_cf_rating', $r );
	}
	if ( isset( $_POST['cf_location'] ) ) {
		update_post_meta( $post_id, '_cf_location', sanitize_text_field( wp_unslash( $_POST['cf_location'] ) ) );
	}
	if ( isset( $_POST['cf_avatar'] ) ) {
		update_post_meta( $post_id, '_cf_avatar', sanitize_text_field( wp_unslash( $_POST['cf_avatar'] ) ) );
	}
}
add_action( 'save_post_testimonio', 'cf_testimonial_save' );

/**
 * Incluir testimonio en el Query Loop block.
 */
function cf_testimonio_query_loop_post_types( $post_types ) {
	$post_types[] = 'testimonio';
	return $post_types;
}
add_filter( 'block_core_query_loop_post_types', 'cf_testimonio_query_loop_post_types' );

/**
 * Registrar meta en REST API para que Query Loop pueda acceder.
 */
function cf_testimonio_register_rest_meta() {
	$meta_fields = array( '_cf_rating', '_cf_location', '_cf_avatar' );
	foreach ( $meta_fields as $key ) {
		register_post_meta( 'testimonio', $key, array(
			'show_in_rest' => true,
			'single'       => true,
			'type'         => 'string',
			'auth_callback' => '__return_true',
		) );
	}
}
add_action( 'init', 'cf_testimonio_register_rest_meta' );
