<?php

/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
// Get block wrapper attributes with hidden class
$wrapper_attributes = get_block_wrapper_attributes();
?>
<div <?php echo $wrapper_attributes; ?> class="wp-block-rlussier-to-tha-top hidden">
	<div class="rlussier-to-tha-top-div" aria-label="Scroll to top">
		<!-- Replace swirl with grid_background.jpeg -->
		<div class="rlussier-to-tha-top-icon-background">
		</div>
		<div class="rlussier-to-tha-top-icon"><img decoding="async"
				src="<?php echo esc_url(WP_PLUGIN_URL . '/to-tha-top/assets/grid_squares_80px.jpeg'); ?>"
				alt="">
		</div>
		<div class="rlussier-to-tha-top-icon"><img decoding="async"
				src="<?php echo esc_url(WP_PLUGIN_URL . '/to-tha-top/assets/rlussier_up_arrow.svg'); ?>"
				alt="">
		</div>
	</div>
</div>