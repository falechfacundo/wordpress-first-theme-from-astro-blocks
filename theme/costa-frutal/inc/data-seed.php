<?php
/**
 * Seed inicial: 33 productos WC + 6 testimonios.
 *
 * Se ejecuta en:
 *  - after_switch_theme (si la opción cf_seeded no existe)
 *  - Customizer → "Acción de seed" = "run"
 *  - WP-CLI: wp eval 'cf_seed_data(true);'
 *
 * @package CostaFrutal
 */

defined( 'ABSPATH' ) || exit;

/**
 * Devuelve el dataset del seed (productos + testimonios + IG).
 */
function cf_seed_dataset() {
	$product_cats = array(
		'jugos'   => array( 'name' => 'Jugos Naturales', 'emoji' => '🥤' ),
		'batidos' => array( 'name' => 'Batidos',         'emoji' => '🥛' ),
		'helados' => array( 'name' => 'Helados Premium', 'emoji' => '🍦' ),
		'postres' => array( 'name' => 'Postres Fríos',   'emoji' => '🍧' ),
	);

	$sizes_bebida = array(
		'be_chico'   => 'Chico (350ml)',
		'be_mediano' => 'Mediano (500ml)',
		'be_grande'  => 'Grande (700ml)',
	);
	$sizes_helado = array(
		'he_chico'   => '1 bocha',
		'he_mediano' => '2 bochas',
		'he_grande'  => '3 bochas',
	);
	$sizes_postre = array(
		'po_chico'   => 'Individual',
		'po_mediano' => 'Para dos',
	);

	$endulzantes = array(
		'natural'     => 'Natural',
		'con_azucar'  => 'Con azúcar',
		'edulcorante' => 'Edulcorante',
	);

	$products = array(
		/* ============================ JUGOS ============================ */
		array( 'id' => 'j-naranja',         'name' => 'Naranja Clásica',          'category' => 'jugos',   'emoji' => '🍊', 'tone' => 'mango',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array( 'Más pedido' ), 'featured' => true,  'desc' => 'Naranjas exprimidas al momento, con toda su pulpa y frescura.' ),
		array( 'id' => 'j-uva',             'name' => 'Uva Roja',                 'category' => 'jugos',   'emoji' => '🍇', 'tone' => 'berry',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Uvas rojas frescas, prensa fría. Antioxidante y dulce natural.' ),
		array( 'id' => 'j-manzana',         'name' => 'Manzana Verde',            'category' => 'jugos',   'emoji' => '🍏', 'tone' => 'lime',    'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Manzana verde y un toque de limón. Refrescante y liviano.' ),
		array( 'id' => 'j-zanahoria',       'name' => 'Zanahoria & Naranja',      'category' => 'jugos',   'emoji' => '🥕', 'tone' => 'mango',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => true,  'desc' => 'Zanahoria fresca, naranja y un toque de jengibre. Energía pura.' ),
		array( 'id' => 'j-kiwi',            'name' => 'Kiwi & Limón',             'category' => 'jugos',   'emoji' => '🥝', 'tone' => 'lime',    'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Kiwi maduro, lima y menta. Explosión de vitamina C.' ),
		array( 'id' => 'j-frutilla',        'name' => 'Frutilla',                 'category' => 'jugos',   'emoji' => '🍓', 'tone' => 'berry',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Frutillas frescas, prensa fría. Dulce, aromático y muy natural.' ),
		array( 'id' => 'j-anana',           'name' => 'Piña Tropical',            'category' => 'jugos',   'emoji' => '🍍', 'tone' => 'mango',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Piña fresca y un toque de menta. Digestivo y muy fresco.' ),
		array( 'id' => 'j-aranja-lima',     'name' => 'Naranja & Lima',           'category' => 'jugos',   'emoji' => '🍋', 'tone' => 'mango',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Naranja sanguina y lima. Cítricos intensos para arrancar el día.' ),
		array( 'id' => 'j-detox',           'name' => 'Detox Verde',              'category' => 'jugos',   'emoji' => '🥬', 'tone' => 'lime',    'sizes' => 'bebida', 'sweet' => false, 'tags' => array( 'Detox' ),         'featured' => true,  'desc' => 'Manzana, pepino, apio, espinaca, jengibre y limón. Reset total.' ),
		array( 'id' => 'j-remolache',       'name' => 'Remolacha & Frutilla',     'category' => 'jugos',   'emoji' => '🍠', 'tone' => 'passion', 'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Remolacha, frutilla y manzana roja. Energía y color en un vaso.' ),
		array( 'id' => 'j-sandia',          'name' => 'Sandía & Menta',           'category' => 'jugos',   'emoji' => '🍉', 'tone' => 'berry',   'sizes' => 'bebida', 'sweet' => false, 'tags' => array(),                  'featured' => false, 'desc' => 'Sandía fresca, gotas de lima y menta. Hidratación máxima.' ),
		array( 'id' => 'j-papaya',          'name' => 'Papaya & Naranja',         'category' => 'jugos',   'emoji' => '🥭', 'tone' => 'mango',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Papaya madura con naranja. Digestivo, dulce y muy suave.' ),
		array( 'id' => 'j-energia',         'name' => 'Energía Total',            'category' => 'jugos',   'emoji' => '⚡', 'tone' => 'passion', 'sizes' => 'bebida', 'sweet' => true,  'tags' => array( 'Energía' ),       'featured' => false, 'desc' => 'Banana, café frío, cacao y almendras. El kick del día.' ),

		/* ============================ BATIDOS ============================ */
		array( 'id' => 'b-frutilla',        'name' => 'Frutilla & Banana',        'category' => 'batidos', 'emoji' => '🍓', 'tone' => 'berry',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => true,  'desc' => 'Frutillas, banana, yogur natural y un toque de vainilla.' ),
		array( 'id' => 'b-mango',           'name' => 'Mango & Maracuyá',         'category' => 'batidos', 'emoji' => '🥭', 'tone' => 'mango',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => true,  'desc' => 'Mango maduro, maracuyá y leche. Cremoso, tropical, irresistible.' ),
		array( 'id' => 'b-banana',          'name' => 'Banana & Cacao',           'category' => 'batidos', 'emoji' => '🍫', 'tone' => 'passion', 'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Banana, cacao puro, leche y un toque de canela. Postre líquido.' ),
		array( 'id' => 'b-verde',           'name' => 'Verde Tropical',           'category' => 'batidos', 'emoji' => '🥬', 'tone' => 'lime',    'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Espinaca, piña, manzana y jengibre. Liviano y nutritivo.' ),
		array( 'id' => 'b-frutos-rojos',    'name' => 'Frutos Rojos',             'category' => 'batidos', 'emoji' => '🫐', 'tone' => 'berry',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Frutilla, arándanos, frambuesa y yogur. Antioxidante top.' ),
		array( 'id' => 'b-pina-coco',       'name' => 'Piña & Coco',              'category' => 'batidos', 'emoji' => '🍍', 'tone' => 'mango',   'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => true,  'desc' => 'Piña fresca, leche de coco y un toque de lima. Sabe a playa.' ),
		array( 'id' => 'b-proteico',        'name' => 'Proteico',                 'category' => 'batidos', 'emoji' => '💪', 'tone' => 'passion', 'sizes' => 'bebida', 'sweet' => true,  'tags' => array( 'Proteínas' ),      'featured' => false, 'desc' => 'Banana, avena, mantequilla de maní, leche y proteína.' ),
		array( 'id' => 'b-cafe',            'name' => 'Café Helado',              'category' => 'batidos', 'emoji' => '☕', 'tone' => 'passion', 'sizes' => 'bebida', 'sweet' => true,  'tags' => array(),                  'featured' => false, 'desc' => 'Café de filtro, leche, hielo y un toque de caramelo.' ),

		/* ============================ HELADOS ============================ */
		array( 'id' => 'h-frutilla-helado', 'name' => 'Frutilla a la crema',      'category' => 'helados', 'emoji' => '🍓', 'tone' => 'berry',   'sizes' => 'helado', 'sweet' => false, 'tags' => array(),                  'featured' => true,  'desc' => 'Helado artesanal de frutilla natural con trocitos reales.' ),
		array( 'id' => 'h-dulce-leche',     'name' => 'Dulce de leche',            'category' => 'helados', 'emoji' => '🍮', 'tone' => 'cream',   'sizes' => 'helado', 'sweet' => false, 'tags' => array(),                  'featured' => true,  'desc' => 'Nuestro clásico. Dulce de leche premium, textura bien cremosa.' ),
		array( 'id' => 'h-limon',           'name' => 'Limón & Menta',             'category' => 'helados', 'emoji' => '🍋', 'tone' => 'mint',    'sizes' => 'helado', 'sweet' => false, 'tags' => array(),                  'featured' => false, 'desc' => 'Helado de limón bien ácido, con menta fresca y crocante de merengue.' ),
		array( 'id' => 'h-mango-helado',    'name' => 'Mango & Maracuyá',         'category' => 'helados', 'emoji' => '🥭', 'tone' => 'mango',   'sizes' => 'helado', 'sweet' => false, 'tags' => array(),                  'featured' => false, 'desc' => 'Helado de mango maduro con swirl de maracuyá.' ),
		array( 'id' => 'h-chocolate',       'name' => 'Chocolate 70%',             'category' => 'helados', 'emoji' => '🍫', 'tone' => 'passion', 'sizes' => 'helado', 'sweet' => false, 'tags' => array(),                  'featured' => false, 'desc' => 'Helado de chocolate amargo al 70%. Intenso y elegante.' ),
		array( 'id' => 'h-pasta-amendola',  'name' => 'Pasta de Almendra',         'category' => 'helados', 'emoji' => '🌰', 'tone' => 'cream',   'sizes' => 'helado', 'sweet' => false, 'tags' => array( 'Vegano' ),         'featured' => false, 'desc' => 'Helado de pasta de almendra tostada, vegano y sin lactosa.' ),

		/* ============================ POSTRES ============================ */
		array( 'id' => 'p-bano-maracuya',   'name' => 'Baño de Maracuyá',          'category' => 'postres', 'emoji' => '🥮', 'tone' => 'mango',   'sizes' => 'postre', 'sweet' => false, 'tags' => array(),                  'featured' => true,  'desc' => 'Bizcochuelo húmedo, crema pastelera y maracuyá fresca.' ),
		array( 'id' => 'p-tiramisu-frio',   'name' => 'Tiramisú Frío',             'category' => 'postres', 'emoji' => '🍰', 'tone' => 'cream',   'sizes' => 'postre', 'sweet' => false, 'tags' => array(),                  'featured' => true,  'desc' => 'Clásico tiramisú, versión helada. Café, mascarpone y cacao.' ),
		array( 'id' => 'p-cheesecake-frutilla', 'name' => 'Cheesecake de Frutilla', 'category' => 'postres', 'emoji' => '🍓', 'tone' => 'berry',   'sizes' => 'postre', 'sweet' => false, 'tags' => array(),                  'featured' => false, 'desc' => 'Base de galletas, crema de queso y coulis de frutilla.' ),
		array( 'id' => 'p-mousse-limon',    'name' => 'Mousse de Limón',           'category' => 'postres', 'emoji' => '🍋', 'tone' => 'mint',    'sizes' => 'postre', 'sweet' => false, 'tags' => array(),                  'featured' => false, 'desc' => 'Mousse bien aireada, con merengue italiano y ralladura de limón.' ),
		array( 'id' => 'p-flan-helado',     'name' => 'Flan Helado',               'category' => 'postres', 'emoji' => '🍮', 'tone' => 'cream',   'sizes' => 'postre', 'sweet' => false, 'tags' => array(),                  'featured' => false, 'desc' => 'Flan casero con caramelo y un centro bien cremoso.' ),
		array( 'id' => 'p-brownie-helado',  'name' => 'Brownie con Helado',        'category' => 'postres', 'emoji' => '🍫', 'tone' => 'passion', 'sizes' => 'postre', 'sweet' => false, 'tags' => array( 'Nuevo' ),         'featured' => false, 'desc' => 'Brownie tibio de chocolate con bocha de helado de vainilla.' ),
	);

	$testimonials = array(
		array( 'name' => 'Camila R.',    'rating' => 5, 'location' => 'Costa de Oro',   'avatar' => '🥑', 'quote' => 'Pedí un detox verde y el mango con maracuyá. Llegaron en 25 minutos y el sabor es brutal, se nota que la fruta es real.' ),
		array( 'name' => 'Federico S.',  'rating' => 5, 'location' => 'Solanas',        'avatar' => '🍫', 'quote' => 'Probé el brownie con helado de chocolate. Para mí es el mejor postre de la zona. El delivery super prolijo.' ),
		array( 'name' => 'Lucía M.',     'rating' => 5, 'location' => 'Pueblo Mio',     'avatar' => '🍌', 'quote' => 'Hago pedidos todas las semanas para el desayuno de la familia. Mis hijos aman el de banana y cacao.' ),
		array( 'name' => 'Martín O.',    'rating' => 5, 'location' => 'Costa de Oro',   'avatar' => '🍨', 'quote' => 'Probé el helado de dulce de leche y me volví fan. Cremoso, intenso, casero. Una joyita.' ),
		array( 'name' => 'Sofía P.',     'rating' => 5, 'location' => 'Laguna del Sauce', 'avatar' => '🍓', 'quote' => 'Lo que más me gusta es que se puede elegir si lo querés con azúcar, edulcorante o natural. Pensado en todo.' ),
		array( 'name' => 'Diego T.',     'rating' => 5, 'location' => 'Manantiales',    'avatar' => '🍍', 'quote' => 'Pedido por WhatsApp en 30 segundos, me contestaron al toque y llegó todo perfecto. Muy buena atención.' ),
	);

	$instagram = array(
		array( 'emoji' => '🥬', 'tone' => 'lime',    'caption' => 'Detox verde listo para repartir 💚' ),
		array( 'emoji' => '🥭', 'tone' => 'mango',   'caption' => 'Mango & Maracuyá, nuestra obsesión' ),
		array( 'emoji' => '🍮', 'tone' => 'cream',   'caption' => 'Helado de dulce de leche, cremoso siempre' ),
		array( 'emoji' => '🍓', 'tone' => 'berry',   'caption' => 'Frutillas a la crema, edición limitada' ),
		array( 'emoji' => '🍍', 'tone' => 'mango',   'caption' => 'Piña & coco sabe a playa 🏖️' ),
		array( 'emoji' => '🍰', 'tone' => 'passion', 'caption' => 'Tiramisú frío, top 3 de la casa' ),
		array( 'emoji' => '🍊', 'tone' => 'mango',   'caption' => 'Naranjas recién exprimidas 🍊' ),
		array( 'emoji' => '🥮', 'tone' => 'mango',   'caption' => 'Baño de maracuyá, recién hecho' ),
	);

	return compact( 'product_cats', 'sizes_bebida', 'sizes_helado', 'sizes_postre', 'endulzantes', 'products', 'testimonials', 'instagram' );
}

/**
 * Ejecuta el seed.
 */
function cf_seed_data( $force = false ) {
	if ( ! $force && get_option( 'cf_seeded' ) ) {
		return;
	}
	if ( ! class_exists( 'WooCommerce' ) ) {
		return;
	}

	$data = cf_seed_dataset();

	/* ============================ Categorías WC ============================ */
	$cat_term_ids = array();
	foreach ( $data['product_cats'] as $key => $info ) {
		$term = term_exists( $info['name'], 'product_cat' );
		if ( ! $term ) {
			$term = wp_insert_term( $info['name'], 'product_cat', array(
				'slug'        => $key,
				'description' => $info['name'],
			) );
		}
		if ( ! is_wp_error( $term ) ) {
			$term_id = is_array( $term ) ? $term['term_id'] : $term;
			$cat_term_ids[ $key ] = $term_id;
			update_term_meta( $term_id, 'cf_emoji', $info['emoji'] );
		}
	}

	/* ============================ Atributos WC ============================ */
	$attr_size_id = wc_attribute_taxonomy_id_by_name( 'pa_tamano' );
	if ( ! $attr_size_id ) {
		wc_create_attribute( array(
			'name'         => 'Tamaño',
			'slug'         => 'tamano',
			'type'         => 'select',
			'order_by'     => 'menu_order',
			'has_archives' => false,
		) );
	}

	$attr_sweet_id = wc_attribute_taxonomy_id_by_name( 'pa_endulzante' );
	if ( ! $attr_sweet_id ) {
		wc_create_attribute( array(
			'name'         => 'Endulzante',
			'slug'         => 'endulzante',
			'type'         => 'select',
			'order_by'     => 'menu_order',
			'has_archives' => false,
		) );
	}

	/* Insertar/asegurar terms de tamaño. */
	$size_map = array(
		'bebida' => $data['sizes_bebida'],
		'helado' => $data['sizes_helado'],
		'postre' => $data['sizes_postre'],
	);
	$all_size_terms = array_unique( array_merge( $data['sizes_bebida'], $data['sizes_helado'], $data['sizes_postre'] ), SORT_REGULAR );
	$size_term_ids = array();
	foreach ( $all_size_terms as $key => $label ) {
		$term = term_exists( $label, 'pa_tamano' );
		if ( ! $term ) {
			$term = wp_insert_term( $label, 'pa_tamano', array( 'slug' => sanitize_title( $label ) ) );
		}
		if ( ! is_wp_error( $term ) ) {
			$size_term_ids[ $label ] = is_array( $term ) ? $term['term_id'] : $term;
		}
	}

	/* Terms de endulzante. */
	$sweetener_term_ids = array();
	foreach ( $data['endulzantes'] as $key => $label ) {
		$term = term_exists( $label, 'pa_endulzante' );
		if ( ! $term ) {
			$term = wp_insert_term( $label, 'pa_endulzante', array( 'slug' => $key ) );
		}
		if ( ! is_wp_error( $term ) ) {
			$sweetener_term_ids[ $key ] = is_array( $term ) ? $term['term_id'] : $term;
		}
	}

	/* ============================ Productos ============================ */
	foreach ( $data['products'] as $p ) {
		$existing = get_posts( array(
			'post_type'      => 'product',
			'meta_key'       => '_cf_id',
			'meta_value'     => $p['id'],
			'posts_per_page' => 1,
			'fields'         => 'ids',
		) );
		$post_id = $existing ? $existing[0] : 0;

		$post_data = array(
			'post_type'    => 'product',
			'post_title'   => $p['name'],
			'post_content' => $p['desc'],
			'post_excerpt' => $p['desc'],
			'post_status'  => 'publish',
		);
		if ( $post_id ) {
			$post_data['ID'] = $post_id;
			wp_update_post( $post_data );
		} else {
			$post_id = wp_insert_post( $post_data );
		}
		if ( ! $post_id || is_wp_error( $post_id ) ) {
			continue;
		}

		// Categoría.
		if ( isset( $cat_term_ids[ $p['category'] ] ) ) {
			wp_set_object_terms( $post_id, array( $cat_term_ids[ $p['category'] ] ), 'product_cat' );
		}

		// Tamaño.
		$size_key = $p['sizes'];
		$size_labels = $size_map[ $size_key ];
		$size_term_ids_for_product = array();
		foreach ( $size_labels as $label ) {
			if ( isset( $size_term_ids[ $label ] ) ) {
				$size_term_ids_for_product[] = $size_term_ids[ $label ];
			}
		}
		if ( $size_term_ids_for_product ) {
			wp_set_object_terms( $post_id, $size_term_ids_for_product, 'pa_tamano' );
		}

		// Endulzante.
		if ( $p['sweet'] ) {
			$sweet_terms = array_values( $sweetener_term_ids );
			wp_set_object_terms( $post_id, $sweet_terms, 'pa_endulzante' );
		}

		// Metas.
		update_post_meta( $post_id, '_cf_id', $p['id'] );
		update_post_meta( $post_id, '_cf_emoji', $p['emoji'] );
		update_post_meta( $post_id, '_cf_tone', $p['tone'] );
		update_post_meta( $post_id, '_cf_has_sweetener', $p['sweet'] ? 1 : 0 );
		update_post_meta( $post_id, '_cf_tags', implode( ',', $p['tags'] ) );
		update_post_meta( $post_id, '_cf_featured', $p['featured'] ? 1 : 0 );
		update_post_meta( $post_id, '_visibility', 'visible' );
		update_post_meta( $post_id, '_stock_status', 'instock' );
		update_post_meta( $post_id, '_manage_stock', 'no' );
		update_post_meta( $post_id, '_price', '0' );
		update_post_meta( $post_id, '_regular_price', '0' );

		// WC product object.
		$product = wc_get_product( $post_id );
		if ( $product ) {
			$product->set_catalog_visibility( 'visible' );
			$product->set_status( 'publish' );
			// Atributos para que aparezcan en el front.
			$attrs = array();
			if ( $size_term_ids_for_product ) {
				$values = array();
				foreach ( $size_term_ids_for_product as $tid ) {
					$term = get_term( $tid );
					if ( $term && ! is_wp_error( $term ) ) {
						$values[] = $term->name;
					}
				}
				$attrs['pa_tamano'] = new WC_Product_Attribute();
				$attrs['pa_tamano']->set_name( 'pa_tamano' );
				$attrs['pa_tamano']->set_options( $values );
				$attrs['pa_tamano']->set_visible( true );
				$attrs['pa_tamano']->set_variation( false );
			}
			if ( $p['sweet'] ) {
				$sweet_values = array_values( $data['endulzantes'] );
				$attrs['pa_endulzante'] = new WC_Product_Attribute();
				$attrs['pa_endulzante']->set_name( 'pa_endulzante' );
				$attrs['pa_endulzante']->set_options( $sweet_values );
				$attrs['pa_endulzante']->set_visible( true );
				$attrs['pa_endulzante']->set_variation( false );
			}
			if ( $attrs ) {
				$product->set_attributes( $attrs );
			}
			$product->save();
		}
	}

	/* ============================ Testimonios ============================ */
	foreach ( $data['testimonials'] as $t ) {
		$existing = get_posts( array(
			'post_type'      => 'testimonio',
			'title'          => $t['name'],
			'posts_per_page' => 1,
			'fields'         => 'ids',
		) );
		$post_id = $existing ? $existing[0] : 0;

		$post_data = array(
			'post_type'    => 'testimonio',
			'post_title'   => $t['name'],
			'post_content' => $t['quote'],
			'post_status'  => 'publish',
		);
		if ( $post_id ) {
			$post_data['ID'] = $post_id;
			wp_update_post( $post_data );
		} else {
			$post_id = wp_insert_post( $post_data );
		}
		if ( $post_id && ! is_wp_error( $post_id ) ) {
			update_post_meta( $post_id, '_cf_rating', $t['rating'] );
			update_post_meta( $post_id, '_cf_location', $t['location'] );
			update_post_meta( $post_id, '_cf_avatar', $t['avatar'] );
		}
	}

	/* ============================ Customizer: Instagram ============================ */
	foreach ( $data['instagram'] as $i => $post ) {
		$idx = $i + 1;
		set_theme_mod( "cf_ig_post_{$idx}_emoji", $post['emoji'] );
		set_theme_mod( "cf_ig_post_{$idx}_caption", $post['caption'] );
		set_theme_mod( "cf_ig_post_{$idx}_tone", $post['tone'] );
	}

	update_option( 'cf_seeded', time() );
}

/**
 * Crear la página "Inicio" con el bloque patrón de la homepage
 * y asignarla como Front Page estática.
 *
 * Se ejecuta antes que cf_seed_data (priority 5 vs 10)
 * para que la página exista cuando se renderice el front-end.
 */
function cf_create_homepage_page() {
	// No recrear si ya existe una página con slug "inicio".
	$existing = get_page_by_path( 'inicio', OBJECT, 'page' );
	if ( $existing ) {
		if ( (int) get_option( 'page_on_front' ) !== $existing->ID ) {
			update_option( 'show_on_front', 'page' );
			update_option( 'page_on_front', $existing->ID );
		}
		return;
	}

	$pattern_file = CF_DIR . 'patterns/homepage-costa-frutal.php';
	if ( ! file_exists( $pattern_file ) ) {
		return;
	}

	$raw = file_get_contents( $pattern_file );

	// Extraer el contenido de bloques Gutenberg (después del cierre PHP).
	if ( ! preg_match( '/\?>\s*(.*)$/s', $raw, $matches ) ) {
		return;
	}
	$block_content = trim( $matches[1] );
	if ( ! $block_content ) {
		return;
	}

	$page_id = wp_insert_post( array(
		'post_type'    => 'page',
		'post_title'   => __( 'Inicio', 'costa-frutal' ),
		'post_name'    => 'inicio',
		'post_content' => $block_content,
		'post_status'  => 'publish',
		'post_author'  => 1,
	) );

	if ( $page_id && ! is_wp_error( $page_id ) ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $page_id );
	}
}
add_action( 'after_switch_theme', 'cf_create_homepage_page', 5 );

add_action( 'after_switch_theme', 'cf_seed_data' );
