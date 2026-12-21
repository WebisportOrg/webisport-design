<?php
// « initialize » n'est pas le portage des initiales : l'exception ne le couvre pas.
function ws_initialize_page( string $title ): string {
	return strtoupper( $title );
}
