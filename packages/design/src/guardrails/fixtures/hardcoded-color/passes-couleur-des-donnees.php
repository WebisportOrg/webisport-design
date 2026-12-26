<?php
/** La couleur vient des données du Club : elle se lit, elle ne s'écrit pas. */
function ws_sector_swatch( string $color ): string {
	return '<span class="ws-swatch" aria-hidden="true" style="background-color:' . esc_attr( $color ) . '"></span>';
}
