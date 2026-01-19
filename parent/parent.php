<?php
/**
 * Plugin Name: Parent 
 * Description: Short description of the plugin
 * Version: 1.0.0
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: parent
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'PARENT_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.0' );
define( 'PARENT_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'PARENT_DIR_PATH', plugin_dir_path( __FILE__ ) );

if( !class_exists( 'PARENTPlugin' ) ){
	class PARENTPlugin{
		function __construct(){
			add_action( 'init', [ $this, 'onInit' ] );
		}

		function onInit(){
			register_block_type( __DIR__ . '/build' );

		}
	}
	new PARENTPlugin();
}