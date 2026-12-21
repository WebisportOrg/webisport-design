<?php
function ws_title( string $label ): string {
	return \mb_convert_case( $label, MB_CASE_UPPER, 'UTF-8' );
}
