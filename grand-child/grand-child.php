<?php
/**
 * Plugin Name: Grand Child 
 * Description: Short description of the plugin
 * Version: 1.0.0
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: grand-child
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'RAGC_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.0' );
define( 'RAGC_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'RAGC_DIR_PATH', plugin_dir_path( __FILE__ ) );

if( !class_exists( 'RAGCPlugin' ) ){
	class RAGCPlugin{
		function __construct(){
			add_action( 'init', [ $this, 'onInit' ] );
		}

		function onInit(){
			register_block_type( __DIR__ . '/build' );

		}
	}
	new RAGCPlugin();
}