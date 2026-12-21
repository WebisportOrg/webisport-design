<?php
// Une closure renfermée dans la fonction des initiales n'hérite pas de l'exception.
function ws_initials( array $labels ): array {
	return array_map( fn ( string $label ): string => mb_strtoupper( $label, 'UTF-8' ), $labels );
}
