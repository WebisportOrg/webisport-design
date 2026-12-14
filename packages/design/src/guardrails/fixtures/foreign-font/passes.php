<?php
function ws_enqueue_fonts(): void {
	wp_enqueue_style( 'ws-design', plugins_url( 'assets/vendor/webisport-design/outils.css', __FILE__ ) );
}
