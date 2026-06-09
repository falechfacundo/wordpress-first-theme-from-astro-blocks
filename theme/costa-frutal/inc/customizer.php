<?php
/**
 * Customizer: datos del local, hero, instagram.
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

function cf_customizer_register( $wp_customize ) {

	/* ============================================================
	   Panel: Costa Frutal
	   ============================================================ */
	$wp_customize->add_panel( 'cf_panel', array(
		'title'       => __( 'Costa Frutal', 'costa-frutal' ),
		'description' => __( 'Configurá los datos del local y el contenido del sitio.', 'costa-frutal' ),
		'priority'    => 30,
	) );

	/* ============================================================
	   Sección: Datos del local
	   ============================================================ */
	$wp_customize->add_section( 'cf_section_local', array(
		'title'    => __( 'Datos del local', 'costa-frutal' ),
		'priority' => 10,
		'panel'    => 'cf_panel',
	) );

	$fields_local = array(
		'cf_business_name'      => array( 'label' => __( 'Nombre del local', 'costa-frutal' ),  'default' => 'Costa Frutal' ),
		'cf_tagline'            => array( 'label' => __( 'Tagline (hero)', 'costa-frutal' ),     'default' => 'Jugos naturales, batidos y postres frescos directo a tu puerta' ),
		'cf_short_description'  => array( 'label' => __( 'Descripción corta (meta y secciones)', 'costa-frutal' ), 'default' => 'Jugos prensados al momento, batidos cremosos, helados artesanales y postres fríos. Delivery en Costa de Oro, Uruguay.' ),
		'cf_brand_location'     => array( 'label' => __( 'Ubicación / zona', 'costa-frutal' ),   'default' => 'Costa de Oro, Uruguay' ),
		'cf_delivery_zone'      => array( 'label' => __( 'Zona de delivery', 'costa-frutal' ),   'default' => 'Costa de Oro y zonas cercanas' ),
		'cf_hours'              => array( 'label' => __( 'Horarios', 'costa-frutal' ),           'default' => 'Mar–Dom · 10:00 a 21:00 hs' ),
		'cf_whatsapp_number'    => array( 'label' => __( 'WhatsApp (sólo dígitos, con código país)', 'costa-frutal' ), 'default' => '59899778899' ),
		'cf_whatsapp_display'   => array( 'label' => __( 'WhatsApp (formato visual)', 'costa-frutal' ), 'default' => '+598 99 778 899' ),
		'cf_email'              => array( 'label' => __( 'Email', 'costa-frutal' ),              'default' => 'hola@costafrutal.com.uy' ),
		'cf_instagram_url'      => array( 'label' => __( 'URL Instagram', 'costa-frutal' ),      'default' => 'https://instagram.com/costafrutal' ),
		'cf_instagram_handle'   => array( 'label' => __( 'Handle Instagram', 'costa-frutal' ),   'default' => '@costafrutal' ),
		'cf_facebook_url'       => array( 'label' => __( 'URL Facebook', 'costa-frutal' ),       'default' => 'https://facebook.com/costafrutal' ),
		'cf_whatsapp_default_msg' => array( 'label' => __( 'Mensaje default de WhatsApp', 'costa-frutal' ), 'default' => 'Hola Costa Frutal, quiero hacer un pedido:' ),
	);

	foreach ( $fields_local as $id => $data ) {
		$wp_customize->add_setting( $id, array(
			'default'           => $data['default'],
			'sanitize_callback' => 'sanitize_text_field',
			'transport'         => 'refresh',
		) );
		$wp_customize->add_control( $id, array(
			'label'   => $data['label'],
			'section' => 'cf_section_local',
			'type'    => 'text',
		) );
	}

	$wp_customize->add_setting( 'cf_short_description', array(
		'default'           => $fields_local['cf_short_description']['default'],
		'sanitize_callback' => 'sanitize_textarea_field',
	) );
	$wp_customize->add_control( 'cf_short_description_ctrl', array(
		'label'   => $fields_local['cf_short_description']['label'],
		'section' => 'cf_section_local',
		'type'    => 'textarea',
		'settings'=> 'cf_short_description',
	) );

	/* ============================================================
	   Sección: Hero
	   ============================================================ */
	$wp_customize->add_section( 'cf_section_hero', array(
		'title'    => __( 'Hero', 'costa-frutal' ),
		'priority' => 20,
		'panel'    => 'cf_panel',
	) );

	$fields_hero = array(
		'cf_hero_eyebrow'   => array( 'label' => __( 'Eyebrow (pildora superior)', 'costa-frutal' ), 'default' => 'Recién hechos · Delivery en Costa de Oro' ),
		'cf_hero_title'     => array( 'label' => __( 'Título principal', 'costa-frutal' ), 'default' => 'Jugos naturales, batidos y postres frescos a tu puerta' ),
		'cf_hero_lead'      => array( 'label' => __( 'Subtítulo', 'costa-frutal' ), 'default' => 'Jugos naturales, batidos y postres frescos directo a tu puerta. Ingredientes seleccionados, sabores reales y entrega rápida en Costa de Oro, Uruguay.' ),
		'cf_hero_stars_text'=> array( 'label' => __( 'Texto de estrellas', 'costa-frutal' ), 'default' => '4.9 · +500 pedidos' ),
	);
	foreach ( $fields_hero as $id => $data ) {
		$wp_customize->add_setting( $id, array(
			'default'           => $data['default'],
			'sanitize_callback' => 'sanitize_text_field',
		) );
		$type = str_contains( $id, 'lead' ) ? 'textarea' : 'text';
		$wp_customize->add_control( $id, array(
			'label'   => $data['label'],
			'section' => 'cf_section_hero',
			'type'    => $type,
		) );
	}

	/* ============================================================
	   Sección: Instagram (8 posts)
	   ============================================================ */
	$wp_customize->add_section( 'cf_section_instagram', array(
		'title'    => __( 'Instagram (mosaico)', 'costa-frutal' ),
		'priority' => 30,
		'panel'    => 'cf_panel',
	) );

	for ( $i = 1; $i <= 8; $i++ ) {
		$base = "cf_ig_post_{$i}";
		$wp_customize->add_setting( "{$base}_emoji", array(
			'default'           => '',
			'sanitize_callback' => 'sanitize_text_field',
		) );
		$wp_customize->add_control( "{$base}_emoji", array(
			'label'   => sprintf( __( 'Post #%d — Emoji', 'costa-frutal' ), $i ),
			'section' => 'cf_section_instagram',
			'type'    => 'text',
		) );
		$wp_customize->add_setting( "{$base}_caption", array(
			'default'           => '',
			'sanitize_callback' => 'sanitize_textarea_field',
		) );
		$wp_customize->add_control( "{$base}_caption", array(
			'label'   => sprintf( __( 'Post #%d — Caption', 'costa-frutal' ), $i ),
			'section' => 'cf_section_instagram',
			'type'    => 'textarea',
		) );
		$wp_customize->add_setting( "{$base}_tone", array(
			'default'           => 'lime',
			'sanitize_callback' => 'sanitize_text_field',
		) );
		$wp_customize->add_control( "{$base}_tone", array(
			'label'   => sprintf( __( 'Post #%d — Tono (lime/mango/passion/berry/mint/cream)', 'costa-frutal' ), $i ),
			'section' => 'cf_section_instagram',
			'type'    => 'select',
			'choices' => array(
				'lime'    => 'Lime',
				'mango'   => 'Mango',
				'passion' => 'Passion',
				'berry'   => 'Berry',
				'mint'    => 'Mint',
				'cream'   => 'Cream',
			),
		) );
	}

	/* ============================================================
	   Sección: Seed
	   ============================================================ */
	$wp_customize->add_section( 'cf_section_seed', array(
		'title'       => __( 'Carga inicial de datos', 'costa-frutal' ),
		'description' => __( 'Importa los 33 productos y 6 testimonios por defecto.', 'costa-frutal' ),
		'priority'    => 40,
		'panel'       => 'cf_panel',
	) );

	$wp_customize->add_setting( 'cf_seed_action', array(
		'default'           => '',
		'sanitize_callback' => 'sanitize_text_field',
		'transport'         => 'refresh',
	) );
	$wp_customize->add_control( 'cf_seed_action', array(
		'label'       => __( 'Acción de seed', 'costa-frutal' ),
		'description' => __( 'Escribí "run" y guardá para ejecutar el seed manualmente.', 'costa-frutal' ),
		'section'     => 'cf_section_seed',
		'type'        => 'text',
	) );
}
add_action( 'customize_register', 'cf_customizer_register' );

/**
 * Maneja la acción del seed desde el Customizer.
 */
function cf_customizer_seed_handler() {
	if ( ! is_admin() || ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$val = get_theme_mod( 'cf_seed_action' );
	if ( 'run' === $val ) {
		cf_seed_data();
		set_theme_mod( 'cf_seed_action', 'done-' . time() );
	}
}
add_action( 'admin_init', 'cf_customizer_seed_handler' );
