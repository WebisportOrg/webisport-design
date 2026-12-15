<?php
function ws_amount( float $value ): string {
	$format = new NumberFormatter( 'fr_FR', NumberFormatter::DECIMAL );
	return str_replace( "\u{202F}", "\u{00A0}", $format->format( $value ) );
}
