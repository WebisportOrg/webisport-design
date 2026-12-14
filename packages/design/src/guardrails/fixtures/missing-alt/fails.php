<?php
function ws_photo( string $src ): string {
	return '<img src="' . esc_url( $src ) . '">';
}
