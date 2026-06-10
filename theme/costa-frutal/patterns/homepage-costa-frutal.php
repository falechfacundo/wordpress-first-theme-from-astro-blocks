<?php
/**
 * Title: Homepage Costa Frutal
 * Slug: costa-frutal/homepage
 * Categories: pages
 * Description: Layout completo de la homepage con bloques nativos: Cover (hero), Columnas (beneficios), Productos WooCommerce, Columnas (cómo funciona), Query Loop (testimonios), Galería, CTA.
 * Viewport Width: 1200
 */
?>
<!-- wp:cover {"overlayColor":"primary-bg","align":"full","style":{"spacing":{"padding":{"top":"8rem","bottom":"8rem","left":"1.5rem","right":"1.5rem"}}},"className":"cf-hero-block cf-reveal"} -->
<div class="wp-block-cover alignfull cf-hero-block cf-reveal" style="padding-top:8rem;padding-right:1.5rem;padding-bottom:8rem;padding-left:1.5rem">
	<span aria-hidden="true" class="wp-block-cover__background has-primary-bg-background-color"></span>
	<div class="wp-block-cover__inner-container">
		<!-- wp:heading {"textAlign":"center","level":1,"style":{"typography":{"fontSize":"clamp(2.5rem, 6vw, 4rem)"}},"fontFamily":"fraunces"} -->
		<h1 class="wp-block-heading has-text-align-center has-fraunces-font-family" style="font-size:clamp(2.5rem, 6vw, 4rem)">Jugos naturales, batidos y postres frescos <strong>a tu puerta</strong></h1>
		<!-- /wp:heading -->

		<!-- wp:paragraph {"align":"center","style":{"typography":{"fontSize":"1.15rem"}},"textColor":"contrast"} -->
		<p class="has-text-align-center has-contrast-color has-text-color" style="font-size:1.15rem">Jugos prensados al momento, batidos cremosos, helados artesanales y postres fríos. Delivery en Costa de Oro, Uruguay.</p>
		<!-- /wp:paragraph -->

		<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"},"style":{"spacing":{"margin":{"top":"2rem"}}}} -->
		<div class="wp-block-buttons" style="margin-top:2rem">
			<!-- wp:button {"backgroundColor":"lime","className":"is-style-fill"} -->
			<div class="wp-block-button is-style-fill"><a class="wp-block-button__link has-lime-background-color has-background wp-element-button" href="https://wa.me/59899778899">Pedir por WhatsApp</a></div>
			<!-- /wp:button -->
			<!-- wp:button {"className":"is-style-outline"} -->
			<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="#menu">Ver menú</a></div>
			<!-- /wp:button -->
		</div>
		<!-- /wp:buttons -->
	</div>
</div>
<!-- /wp:cover -->

<!-- wp:group {"style":{"spacing":{"padding":{"top":"5rem","bottom":"5rem","left":"1.5rem","right":"1.5rem"}}},"className":"cf-benefits-block cf-reveal"} -->
<div class="wp-block-group cf-benefits-block cf-reveal" style="padding-top:5rem;padding-bottom:5rem;padding-left:1.5rem;padding-right:1.5rem" id="beneficios">
	<!-- wp:heading {"textAlign":"center","fontFamily":"fraunces"} -->
	<h2 class="wp-block-heading has-text-align-center has-fraunces-font-family">Hecho como <strong>en casa</strong>, pero con onda</h2>
	<!-- /wp:heading -->

	<!-- wp:paragraph {"align":"center"} -->
	<p class="has-text-align-center">Cuidamos cada detalle: desde la fruta hasta que llega a tu puerta.</p>
	<!-- /wp:paragraph -->

	<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"1.5rem","left":"1.5rem"}}},"className":"cf-benefits-grid"} -->
	<div class="wp-block-columns">
		<!-- wp:column -->
		<div class="wp-block-column">
			<!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1.5rem"}},"fontFamily":"fraunces"} -->
			<h3 class="wp-block-heading has-fraunces-font-family" style="font-size:1.5rem">Fruta natural</h3>
			<!-- /wp:heading -->
			<!-- wp:paragraph -->
			<p>Frutas frescas seleccionadas, sin pulpas artificiales ni conservantes.</p>
			<!-- /wp:paragraph -->
		</div>
		<!-- /wp:column -->

		<!-- wp:column -->
		<div class="wp-block-column">
			<!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1.5rem"}},"fontFamily":"fraunces"} -->
			<h3 class="wp-block-heading has-fraunces-font-family" style="font-size:1.5rem">Con o sin azúcar</h3>
			<!-- /wp:heading -->
			<!-- wp:paragraph -->
			<p>Elegí cómo lo querés: natural, con azúcar o con edulcorante. Vos decidís.</p>
			<!-- /wp:paragraph -->
		</div>
		<!-- /wp:column -->

		<!-- wp:column -->
		<div class="wp-block-column">
			<!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1.5rem"}},"fontFamily":"fraunces"} -->
			<h3 class="wp-block-heading has-fraunces-font-family" style="font-size:1.5rem">Entrega rápida</h3>
			<!-- /wp:heading -->
			<!-- wp:paragraph -->
			<p>Delivery en Costa de Oro y zonas cercanas. Llega en 30 a 45 minutos.</p>
			<!-- /wp:paragraph -->
		</div>
		<!-- /wp:column -->

		<!-- wp:column -->
		<div class="wp-block-column">
			<!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1.5rem"}},"fontFamily":"fraunces"} -->
			<h3 class="wp-block-heading has-fraunces-font-family" style="font-size:1.5rem">Preparado al momento</h3>
			<!-- /wp:heading -->
			<!-- wp:paragraph -->
			<p>Cada pedido se arma al recibirlo. Nada de stock, todo bien fresco.</p>
			<!-- /wp:paragraph -->
		</div>
		<!-- /wp:column -->
	</div>
	<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"style":{"spacing":{"padding":{"top":"5rem","bottom":"5rem","left":"1.5rem","right":"1.5rem"}}},"backgroundColor":"secondary","className":"cf-menu-block cf-reveal"} -->
<div class="wp-block-group cf-menu-block cf-reveal has-secondary-background-color has-background" style="padding-top:5rem;padding-bottom:5rem;padding-left:1.5rem;padding-right:1.5rem" id="menu">
	<!-- wp:heading {"textAlign":"center","fontFamily":"fraunces"} -->
	<h2 class="wp-block-heading has-text-align-center has-fraunces-font-family">Elegí tus <strong>favoritos</strong></h2>
	<!-- /wp:heading -->

	<!-- wp:paragraph {"align":"center"} -->
	<p class="has-text-align-center">Más de 30 opciones entre jugos, batidos, helados y postres frescos.</p>
	<!-- /wp:paragraph -->

	<!-- wp:woocommerce/product-query {"queryId":1,"query":{"perPage":12,"pages":0,"offset":0,"postType":"product","order":"asc","orderBy":"menu_order","author":"","search":"","exclude":[],"sticky":"","inherit":false,"taxQuery":[]},"tags":[],"displayLayout":{"type":"flex","columns":3},"align":"wide"} -->
	<div class="wp-block-woocommerce-product-query alignwide">
		<!-- wp:post-template {"className":"products-block-post-template","__woocommerceNamespace":"woocommerce/product-query/product-template"} -->
		<!-- wp:woocommerce/product-image {"isDescendentOfQueryLoop":true} /-->
		<!-- wp:post-title {"textAlign":"center","level":3,"fontSize":"medium","__woocommerceNamespace":"woocommerce/product-query/product-title"} /-->
		<!-- /wp:post-template -->
	</div>
	<!-- /wp:woocommerce/product-query -->
</div>
<!-- /wp:group -->

<!-- wp:group {"style":{"spacing":{"padding":{"top":"5rem","bottom":"5rem","left":"1.5rem","right":"1.5rem"}}},"className":"cf-steps-block cf-reveal"} -->
<div class="wp-block-group cf-steps-block cf-reveal" style="padding-top:5rem;padding-bottom:5rem;padding-left:1.5rem;padding-right:1.5rem" id="como-funciona">
	<!-- wp:heading {"textAlign":"center","fontFamily":"fraunces"} -->
	<h2 class="wp-block-heading has-text-align-center has-fraunces-font-family">Pedir es <strong>así de fácil</strong></h2>
	<!-- /wp:heading -->

	<!-- wp:paragraph {"align":"center"} -->
	<p class="has-text-align-center">Cuatro pasos. Sin registrarte, sin apps. Todo por WhatsApp.</p>
	<!-- /wp:paragraph -->

	<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"1.5rem","left":"1.5rem"}}},"className":"cf-steps-grid"} -->
	<div class="wp-block-columns">
		<!-- wp:column -->
		<div class="wp-block-column">
			<!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1.5rem"}},"fontFamily":"fraunces"} -->
			<h3 class="wp-block-heading has-fraunces-font-family" style="font-size:1.5rem">1. Elegís tus productos</h3>
			<!-- /wp:heading -->
			<!-- wp:paragraph -->
			<p>Recorré el menú, elegí tamaños, endulzantes y agregá al pedido.</p>
			<!-- /wp:paragraph -->
		</div>
		<!-- /wp:column -->

		<!-- wp:column -->
		<div class="wp-block-column">
			<!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1.5rem"}},"fontFamily":"fraunces"} -->
			<h3 class="wp-block-heading has-fraunces-font-family" style="font-size:1.5rem">2. Armás tu pedido</h3>
			<!-- /wp:heading -->
			<!-- wp:paragraph -->
			<p>Revisá el carrito, ajustá cantidades y dejá tus datos de entrega.</p>
			<!-- /wp:paragraph -->
		</div>
		<!-- /wp:column -->

		<!-- wp:column -->
		<div class="wp-block-column">
			<!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1.5rem"}},"fontFamily":"fraunces"} -->
			<h3 class="wp-block-heading has-fraunces-font-family" style="font-size:1.5rem">3. Lo enviás por WhatsApp</h3>
			<!-- /wp:heading -->
			<!-- wp:paragraph -->
			<p>Con un solo click se abre WhatsApp con el pedido completo y listo.</p>
			<!-- /wp:paragraph -->
		</div>
		<!-- /wp:column -->

		<!-- wp:column -->
		<div class="wp-block-column">
			<!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"1.5rem"}},"fontFamily":"fraunces"} -->
			<h3 class="wp-block-heading has-fraunces-font-family" style="font-size:1.5rem">4. Coordinamos entrega y pago</h3>
			<!-- /wp:heading -->
			<!-- wp:paragraph -->
			<p>Te confirmamos el horario y la forma de pago. Delivery en 30–45 min.</p>
			<!-- /wp:paragraph -->
		</div>
		<!-- /wp:column -->
	</div>
	<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"style":{"spacing":{"padding":{"top":"5rem","bottom":"5rem","left":"1.5rem","right":"1.5rem"}}},"backgroundColor":"secondary","className":"cf-testimonials-block cf-reveal"} -->
<div class="wp-block-group cf-testimonials-block cf-reveal has-secondary-background-color has-background" style="padding-top:5rem;padding-bottom:5rem;padding-left:1.5rem;padding-right:1.5rem" id="testimonios">
	<!-- wp:heading {"textAlign":"center","fontFamily":"fraunces"} -->
	<h2 class="wp-block-heading has-text-align-center has-fraunces-font-family">Lo que dicen <strong>nuestros clientes</strong></h2>
	<!-- /wp:heading -->

	<!-- wp:query {"queryId":0,"query":{"perPage":6,"pages":0,"offset":0,"postType":"testimonio","order":"desc","orderBy":"date","author":"","search":"","exclude":[],"sticky":"","inherit":false},"displayLayout":{"type":"flex","columns":3}} -->
	<div class="wp-block-query">
		<!-- wp:post-template -->
		<!-- wp:post-title {"level":3,"fontSize":"medium"} /-->
		<!-- wp:post-excerpt /-->
		<!-- /wp:post-template -->
	</div>
	<!-- /wp:query -->
</div>
<!-- /wp:group -->

<!-- wp:group {"style":{"spacing":{"padding":{"top":"5rem","bottom":"5rem","left":"1.5rem","right":"1.5rem"}}},"className":"cf-instagram-block cf-reveal"} -->
<div class="wp-block-group cf-instagram-block cf-reveal" style="padding-top:5rem;padding-bottom:5rem;padding-left:1.5rem;padding-right:1.5rem" id="instagram">
	<!-- wp:heading {"textAlign":"center","fontFamily":"fraunces"} -->
	<h2 class="wp-block-heading has-text-align-center has-fraunces-font-family">Seguinos en <strong>@costafrutal</strong></h2>
	<!-- /wp:heading -->

	<!-- wp:gallery {"linkTo":"none","align":"wide"} -->
	<figure class="wp-block-gallery alignwide has-nested-images columns-default">
		<!-- wp:image {"sizeSlug":"large","linkDestination":"none"} -->
		<figure class="wp-block-image size-large"><img src="" alt="Instagram 1"/></figure>
		<!-- /wp:image -->
		<!-- wp:image {"sizeSlug":"large","linkDestination":"none"} -->
		<figure class="wp-block-image size-large"><img src="" alt="Instagram 2"/></figure>
		<!-- /wp:image -->
		<!-- wp:image {"sizeSlug":"large","linkDestination":"none"} -->
		<figure class="wp-block-image size-large"><img src="" alt="Instagram 3"/></figure>
		<!-- /wp:image -->
	</figure>
	<!-- /wp:gallery -->
</div>
<!-- /wp:group -->

<!-- wp:cover {"overlayColor":"primary-bg","align":"full","style":{"spacing":{"padding":{"top":"6rem","bottom":"6rem","left":"1.5rem","right":"1.5rem"}}},"className":"cf-cta-block cf-reveal"} -->
<div class="wp-block-cover alignfull cf-cta-block cf-reveal" style="padding-top:6rem;padding-right:1.5rem;padding-bottom:6rem;padding-left:1.5rem">
	<span aria-hidden="true" class="wp-block-cover__background has-primary-bg-background-color"></span>
	<div class="wp-block-cover__inner-container">
		<!-- wp:heading {"textAlign":"center","fontFamily":"fraunces"} -->
		<h2 class="wp-block-heading has-text-align-center has-fraunces-font-family">Pedí tu <strong>momento fresco</strong> ahora</h2>
		<!-- /wp:heading -->

		<!-- wp:paragraph {"align":"center","style":{"typography":{"fontSize":"1.15rem"}}} -->
		<p class="has-text-align-center" style="font-size:1.15rem">Estamos a un WhatsApp de distancia. Te respondemos en minutos y en 30-45 minutos tenés tu pedido en la puerta.</p>
		<!-- /wp:paragraph -->

		<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"},"style":{"spacing":{"margin":{"top":"2rem"}}}} -->
		<div class="wp-block-buttons" style="margin-top:2rem">
			<!-- wp:button {"backgroundColor":"lime","className":"is-style-fill"} -->
			<div class="wp-block-button is-style-fill"><a class="wp-block-button__link has-lime-background-color has-background wp-element-button" href="https://wa.me/59899778899">Pedir por WhatsApp</a></div>
			<!-- /wp:button -->
		</div>
		<!-- /wp:buttons -->
	</div>
</div>
<!-- /wp:cover -->
