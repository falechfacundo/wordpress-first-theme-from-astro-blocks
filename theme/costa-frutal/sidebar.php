<?php
/**
 * Sidebar.
 *
 * @package CostaFrutal
 */

if ( ! is_active_sidebar( 'sidebar-1' ) ) {
	return;
}
?>
<aside class="cf-sidebar" style="display:grid;gap:1.5rem;padding:1.5rem;background:var(--cf-bg-secondary);border:1px solid var(--cf-bg-border);border-radius:var(--cf-radius-lg);margin-top:2rem">
	<?php dynamic_sidebar( 'sidebar-1' ); ?>
</aside>
