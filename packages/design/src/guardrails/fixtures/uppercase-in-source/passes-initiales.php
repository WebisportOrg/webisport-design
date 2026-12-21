<?php
// L'exception nommée : le portage PHP de la règle des deux lettres met la première lettre en
// capitale, dans une fonction ou une méthode dont le nom dit « initial ».
final class Ws_Avatar {
	public static function initials( string $name ): string {
		$letters = preg_split( '//u', trim( $name ), -1, PREG_SPLIT_NO_EMPTY );
		return self::initial( $letters[0] ?? '' ) . mb_strtolower( $letters[1] ?? '', 'UTF-8' );
	}

	private static function initial( string $letter ): string {
		return mb_strtoupper( $letter, 'UTF-8' );
	}
}

function ws_club_initials( string $short_name ): string {
	return mb_strtoupper( mb_substr( trim( $short_name ), 0, 1 ), 'UTF-8' );
}

function ws_title_case( string $label ): string {
	return mb_convert_case( $label, MB_CASE_TITLE, 'UTF-8' );
}
