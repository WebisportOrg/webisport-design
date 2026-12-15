<?php
function ws_photo( string $src ): string {
	return '<img alt="" src="' . esc_url( $src ) . '">';
}
