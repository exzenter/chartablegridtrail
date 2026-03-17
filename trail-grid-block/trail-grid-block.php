<?php
/**
 * Plugin Name:       Trail Grid Block
 * Plugin URI:        https://github.com/jh3yy
 * Description:       Interactive CSS trail grid with hover animations — Gutenberg block.
 * Version:           1.0.0
 * Requires at least: 6.6
 * Requires PHP:      8.1
 * Author:            Jhey
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       trail-grid-block
 *
 * @package TrailGridBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Registers the block using the metadata loaded from the `block.json` file.
 */
function trail_grid_block_init(): void {
	register_block_type( __DIR__ . '/build/trail-grid' );
}
add_action( 'init', 'trail_grid_block_init' );
