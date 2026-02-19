<?php
/**
 * Template Part: Column CTA
 *
 * Call-to-action block component. Reusable across multiple locations.
 * Accepts optional $args for customization. Falls back to post meta
 * fields (cta_text, cta_url) if available, then to hardcoded defaults.
 *
 * Usage:
 *   get_template_part( 'template-parts/column-cta', null, array(
 *       'text'        => 'Custom heading text',
 *       'button_text' => 'Custom button label',
 *       'url'         => '/custom-url/',
 *   ) );
 *
 * @package SYG_SaaS
 * @since   1.0.0
 */

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/*
 * Default values.
 */
$defaults = array(
	'text'        => 'あなたのSaaSのコンテンツ競争力を無料で診断しませんか？',
	'button_text' => '無料で診断する',
	'url'         => '/',
);

/*
 * Merge in $args passed via get_template_part().
 * $args is automatically available in WP 5.5+ when using the third parameter.
 */
$args = wp_parse_args(
	isset( $args ) ? $args : array(),
	$defaults
);

/*
 * Override with post meta if we are inside a singular post context
 * and the post has custom CTA fields set.
 */
if ( is_singular() ) {
	$post_id      = get_the_ID();
	$meta_cta_text = get_post_meta( $post_id, 'cta_text', true );
	$meta_cta_url  = get_post_meta( $post_id, 'cta_url', true );

	if ( ! empty( $meta_cta_text ) ) {
		$args['text'] = $meta_cta_text;
	}
	if ( ! empty( $meta_cta_url ) ) {
		$args['url'] = $meta_cta_url;
	}
}

$cta_text        = esc_html( $args['text'] );
$cta_button_text = esc_html( $args['button_text'] );
$cta_url         = esc_url( $args['url'] );
?>

<aside class="column-cta" aria-label="CTA">
	<div class="column-cta__inner">

		<?php // Decorative gradient accent line. ?>
		<div class="column-cta__accent" aria-hidden="true"></div>

		<?php // CTA Heading. ?>
		<p class="column-cta__text"><?php echo $cta_text; ?></p>

		<?php // CTA Button with pulse animation. ?>
		<div class="column-cta__button-wrapper">
			<a
				href="<?php echo $cta_url; ?>"
				class="column-cta__button column-cta__button--pulse"
				role="button"
			>
				<span class="column-cta__button-label"><?php echo $cta_button_text; ?></span>
				<svg class="column-cta__button-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18"
					viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
					stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<line x1="5" y1="12" x2="19" y2="12" />
					<polyline points="12 5 19 12 12 19" />
				</svg>
			</a>
		</div>

		<?php // Supplementary note. ?>
		<p class="column-cta__note">
			※ 3分で完了。クレジットカード不要。
		</p>

	</div>
</aside>
