<?php
function ws_amount( float $value ): string {
	$format = new NumberFormatter( 'fr_FR', NumberFormatter::DECIMAL );
	return $format->format( $value );
}
